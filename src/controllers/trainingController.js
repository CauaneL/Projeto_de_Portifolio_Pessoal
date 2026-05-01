const database = require('../database');
const { getMissingFields, sendValidationError } = require('../utils/validation');

const createTraining = (req, res) => {
  const missingFields = getMissingFields(req.body, ['title', 'description', 'workload']);

  if (missingFields.length > 0) {
    return sendValidationError(res, missingFields);
  }

  const training = {
    id: String(database.counters.trainings++),
    title: req.body.title,
    description: req.body.description,
    workload: req.body.workload,
    instructor: req.body.instructor || null,
    createdAt: new Date().toISOString(),
  };

  database.trainings.push(training);
  return res.status(201).json(training);
};

const listTrainings = (req, res) => {
  return res.status(200).json(database.trainings);
};

const getTrainingById = (req, res) => {
  const training = database.trainings.find((item) => item.id === req.params.id);

  if (!training) {
    return res.status(404).json({ error: 'Treinamento nao encontrado' });
  }

  return res.status(200).json(training);
};

const updateTraining = (req, res) => {
  const training = database.trainings.find((item) => item.id === req.params.id);

  if (!training) {
    return res.status(404).json({ error: 'Treinamento nao encontrado' });
  }

  const missingFields = getMissingFields(req.body, ['title', 'description', 'workload']);

  if (missingFields.length > 0) {
    return sendValidationError(res, missingFields);
  }

  training.title = req.body.title;
  training.description = req.body.description;
  training.workload = req.body.workload;
  training.instructor = req.body.instructor || training.instructor;
  training.updatedAt = new Date().toISOString();

  return res.status(200).json(training);
};

const deleteTraining = (req, res) => {
  const trainingIndex = database.trainings.findIndex((item) => item.id === req.params.id);

  if (trainingIndex === -1) {
    return res.status(404).json({ error: 'Treinamento nao encontrado' });
  }

  const [deletedTraining] = database.trainings.splice(trainingIndex, 1);

  return res.status(200).json({
    message: 'Treinamento removido com sucesso',
    data: deletedTraining,
  });
};

module.exports = {
  createTraining,
  listTrainings,
  getTrainingById,
  updateTraining,
  deleteTraining,
};
