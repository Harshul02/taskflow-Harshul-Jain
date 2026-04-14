const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const controller = require('../controllers/project.controller');

router.use(auth);

router.get('/', controller.getProjects);
router.post('/', controller.createProject);
router.get('/:id', controller.getProjectById);
router.patch('/:id', controller.updateProject);
router.delete('/:id', controller.deleteProject);
router.get('/:id/stats', controller.getProjectStats);

module.exports = router;