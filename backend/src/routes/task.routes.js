const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const controller = require('../controllers/task.controller');

router.use(auth);

router.get('/projects/:id/tasks', controller.getTasks);
router.post('/projects/:id/tasks', controller.createTask);
router.patch('/tasks/:id', controller.updateTask);
router.delete('/tasks/:id', controller.deleteTask);

module.exports = router;