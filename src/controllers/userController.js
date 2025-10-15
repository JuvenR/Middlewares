const { AppError } = require('../utils/appError');

let users = [];

// GET /api/users
const getUsers = (req, res) => {
  res.json({
    status: 'exitoso',
    results: users.length,
    data: users,
  });
};

// POST /api/users
const addUser = (req, res, next) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return next(new AppError('el nombre y el email son obligatorios', 400));
  }

  const newUser = { name, email };
  users.push(newUser);

  res.status(201).json({
    status: 'exitoso',
    message: 'usuario agregado',
    data: newUser,
  });
};

// DELETE /api/users/:index
const deleteUser = (req, res, next) => {
  const index = parseInt(req.params.index, 10);

  if (isNaN(index) || index < 0 || index >= users.length) {
    return next(new AppError('usuario no encontrado', 404));
  }

  const deletedUser = users.splice(index, 1)[0];

  res.json({
    status: 'exitoso',
    message: 'usario eliminado',
    data: deletedUser,
  });
};

module.exports = { getUsers, addUser, deleteUser };
