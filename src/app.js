require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const { AppError, globalErrorHandler } = require('./utils/appError');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(morgan('dev'));

// Rutas
app.use('/api/users', userRoutes);

// Rutas no encontradas
app.use((req, res, next) => {
  next(new AppError(`No se pudo encontrar ${req.originalUrl} en el servidor`, 404));
});


// Manejador global de errores
app.use(globalErrorHandler);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
