const database = require('../database');
const { getMissingFields, sendValidationError } = require('../utils/validation');

const createEnrollment = (req, res) => {
  const missingFields = getMissingFields(req.body, ['userId', 'trainingId']);

  if (missingFields.length > 0) {
    return sendValidationError(res, missingFields);
  }

  const enrollment = {
    id: String(database.counters.enrollments++),
    userId: String(req.body.userId),
    trainingId: String(req.body.trainingId),
    status: req.body.status || 'active',
    enrolledAt: new Date().toISOString(),
  };

  database.enrollments.push(enrollment);
  return res.status(201).json(enrollment);
};

const listEnrollments = (req, res) => {
  return res.status(200).json(database.enrollments);
};

const deleteEnrollment = (req, res) => {
  const enrollmentIndex = database.enrollments.findIndex((item) => item.id === req.params.id);

  if (enrollmentIndex === -1) {
    return res.status(404).json({ error: 'Inscricao nao encontrada' });
  }

  const [deletedEnrollment] = database.enrollments.splice(enrollmentIndex, 1);

  return res.status(200).json({
    message: 'Inscricao removida com sucesso',
    data: deletedEnrollment,
  });
};

module.exports = {
  createEnrollment,
  listEnrollments,
  deleteEnrollment,
};
