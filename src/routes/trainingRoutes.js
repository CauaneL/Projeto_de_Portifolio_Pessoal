const express = require('express');
const trainingController = require('../controllers/trainingController');

const router = express.Router();

router.post('/', trainingController.createTraining);
router.get('/', trainingController.listTrainings);
router.get('/:id', trainingController.getTrainingById);
router.put('/:id', trainingController.updateTraining);
router.delete('/:id', trainingController.deleteTraining);

module.exports = router;
