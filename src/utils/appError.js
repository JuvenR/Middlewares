const fs = require('fs');
const winston = require('winston');

// Crear transportes de winston (archivo error.log)
const logger = winston.createLogger({
  level: 'error',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log' })
  ],
});

// Clase personalizada para errores
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode || 500;
    this.status = `${statusCode}`.startsWith('4') ? 'fallo' : 'error';
    Error.captureStackTrace(this, this.constructor);
  }
}

// Middleware global de manejo de errores
const globalErrorHandler = (err, req, res, next) => {
  logger.error({
    message: err.message,
    statusCode: err.statusCode || 500,
    stack: err.stack,
  });

  res.status(err.statusCode || 500).json({
    status: err.status || 'error',
    message: err.message || 'error interno del servidor',
  });
};

module.exports = { AppError, globalErrorHandler };
