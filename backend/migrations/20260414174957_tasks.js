/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('tasks', (table) => {
    table.uuid('id').primary();
    table.string('title').notNullable();
    table.text('description');

    table.enu('status', ['todo', 'in_progress', 'done']).defaultTo('todo');
    table.enu('priority', ['low', 'medium', 'high']).defaultTo('medium');

    table.uuid('project_id').references('id').inTable('projects').onDelete('CASCADE');
    table.uuid('assignee_id').references('id').inTable('users');

    table.date('due_date');

    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('tasks');
};
