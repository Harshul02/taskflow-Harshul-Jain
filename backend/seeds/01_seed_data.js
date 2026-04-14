const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

exports.seed = async function (knex) {
  await knex('tasks').del();
  await knex('projects').del();
  await knex('users').del();

  const password = await bcrypt.hash('password123', 12);

  const userId = uuidv4();
  const projectId = uuidv4();

  await knex('users').insert([
    {
      id: userId,
      name: 'Test User',
      email: 'test@example.com',
      password,
    },
  ]);

  await knex('projects').insert([
    {
      id: projectId,
      name: 'Demo Project',
      description: 'Seeded project',
      owner_id: userId,
    },
  ]);

  await knex('tasks').insert([
    {
      id: uuidv4(),
      title: 'Task 1',
      status: 'todo',
      priority: 'low',
      project_id: projectId,
      assignee_id: userId,
    },
    {
      id: uuidv4(),
      title: 'Task 2',
      status: 'in_progress',
      priority: 'medium',
      project_id: projectId,
      assignee_id: userId,
    },
    {
      id: uuidv4(),
      title: 'Task 3',
      status: 'done',
      priority: 'high',
      project_id: projectId,
      assignee_id: userId,
    },
  ]);
};