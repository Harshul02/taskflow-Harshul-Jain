const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { getPagination, formatPagination } = require('../utils/pagination');

exports.createProject = async (req, res, next) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        error: 'validation failed',
        fields: { name: 'is required' },
      });
    }

    const project = {
      id: uuidv4(),
      name,
      description,
      owner_id: req.user.user_id,
    };

    await db('projects').insert(project);

    res.status(201).json(project);
  } catch (err) {
    next(err);
  }
};

exports.getProjects = async (req, res, next) => {
  try {
    const userId = req.user.user_id;
    const { page, limit, offset } = getPagination(req);

    const baseQuery = db('projects')
      .where('owner_id', userId)
      .orWhereIn('id', function () {
        this.select('project_id').from('tasks').where('assignee_id', userId);
      });

    const totalResult = await baseQuery.clone().count('* as count').first();
    const projects = await baseQuery.clone().limit(limit).offset(offset);

    res.json({
      data: projects,
      pagination: formatPagination({
        total: parseInt(totalResult.count),
        page,
        limit,
      }),
    });
  } catch (err) {
    next(err);
  }
};

exports.getProjectById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await db('projects').where({ id }).first();

    if (!project) {
      return res.status(404).json({ error: 'not found' });
    }

    const tasks = await db('tasks').where({ project_id: id });

    res.json({ ...project, tasks });
  } catch (err) {
    next(err);
  }
};

exports.updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await db('projects').where({ id }).first();

    if (!project) return res.status(404).json({ error: 'not found' });

    if (project.owner_id !== req.user.user_id) {
      return res.status(403).json({ error: 'forbidden' });
    }

    const { name, description } = req.body;

    await db('projects').where({ id }).update({
      name,
      description,
    });

    const updated = await db('projects').where({ id }).first();

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;

    const project = await db('projects').where({ id }).first();

    if (!project) return res.status(404).json({ error: 'not found' });

    if (project.owner_id !== req.user.user_id) {
      return res.status(403).json({ error: 'forbidden' });
    }

    await db('projects').where({ id }).del();

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

exports.getProjectStats = async (req, res, next) => {
  try {
    const { id } = req.params;

    const byStatus = await db('tasks')
      .select('status')
      .count('* as count')
      .where({ project_id: id })
      .groupBy('status');

    const byAssignee = await db('tasks')
      .select('assignee_id')
      .count('* as count')
      .where({ project_id: id })
      .groupBy('assignee_id');

    res.json({ byStatus, byAssignee });
  } catch (err) {
    next(err);
  }
};