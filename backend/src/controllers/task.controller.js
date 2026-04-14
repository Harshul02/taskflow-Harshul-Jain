const db = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { getPagination, formatPagination } = require('../utils/pagination');

exports.getTasks = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, assignee } = req.query;
    const { page, limit, offset } = getPagination(req);

    let query = db('tasks').where({ project_id: id });

    if (status) query = query.andWhere({ status });
    if (assignee) query = query.andWhere({ assignee_id: assignee });

    const totalResult = await query.clone().count('* as count').first();

    const tasks = await query
      .clone()
      .limit(limit)
      .offset(offset)
      .orderBy('created_at', 'desc');

    res.json({
      data: tasks,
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

exports.createTask = async (req, res, next) => {
  try {
    const { id: project_id } = req.params;
    const { title, description, priority, assignee_id, due_date } = req.body;

    if (!title) {
      return res.status(400).json({
        error: 'validation failed',
        fields: { title: 'is required' },
      });
    }

    const task = {
      id: uuidv4(),
      title,
      description,
      priority,
      project_id,
      assignee_id,
      due_date,
    };

    await db('tasks').insert(task);

    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

exports.updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await db('tasks').where({ id }).first();

    if (!task) return res.status(404).json({ error: 'not found' });

    await db('tasks')
      .where({ id })
      .update({
        ...req.body,
        updated_at: db.fn.now(),
      });

    const updated = await db('tasks').where({ id }).first();

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    const task = await db('tasks').where({ id }).first();

    if (!task) return res.status(404).json({ error: 'not found' });

    const project = await db('projects').where({ id: task.project_id }).first();

    if (
      project.owner_id !== req.user.user_id &&
      task.assignee_id !== req.user.user_id
    ) {
      return res.status(403).json({ error: 'forbidden' });
    }

    await db('tasks').where({ id }).del();

    res.status(204).send();
  } catch (err) {
    next(err);
  }
};