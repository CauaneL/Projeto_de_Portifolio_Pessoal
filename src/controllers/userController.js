const database = require('../database');
const { getMissingFields, sendValidationError } = require('../utils/validation');

const createUser = (req, res) => {
  const missingFields = getMissingFields(req.body, ['name', 'email']);

  if (missingFields.length > 0) {
    return sendValidationError(res, missingFields);
  }

  const user = {
    id: String(database.counters.users++),
    name: req.body.name,
    email: req.body.email,
    role: req.body.role || 'student',
    createdAt: new Date().toISOString(),
  };

  database.users.push(user);
  return res.status(201).json(user);
};

const listUsers = (req, res) => {
  return res.status(200).json(database.users);
};

const getUserById = (req, res) => {
  const user = database.users.find((item) => item.id === req.params.id);

  if (!user) {
    return res.status(404).json({ error: 'Usuario nao encontrado' });
  }

  return res.status(200).json(user);
};

const updateUser = (req, res) => {
  const user = database.users.find((item) => item.id === req.params.id);

  if (!user) {
    return res.status(404).json({ error: 'Usuario nao encontrado' });
  }

  const missingFields = getMissingFields(req.body, ['name', 'email']);

  if (missingFields.length > 0) {
    return sendValidationError(res, missingFields);
  }

  user.name = req.body.name;
  user.email = req.body.email;
  user.role = req.body.role || user.role;
  user.updatedAt = new Date().toISOString();

  return res.status(200).json(user);
};

const deleteUser = (req, res) => {
  const userIndex = database.users.findIndex((item) => item.id === req.params.id);

  if (userIndex === -1) {
    return res.status(404).json({ error: 'Usuario nao encontrado' });
  }

  const [deletedUser] = database.users.splice(userIndex, 1);

  return res.status(200).json({
    message: 'Usuario removido com sucesso',
    data: deletedUser,
  });
};

module.exports = {
  createUser,
  listUsers,
  getUserById,
  updateUser,
  deleteUser,
};
