import { AppError } from '../utils/app-error.js';

export function notFoundHandler(_req, _res, next) {
  next(new AppError(404, 'La ruta solicitada no existe.'));
}

export function errorHandler(error, _req, res, _next) {
  if (res.headersSent) {
    return;
  }

  if (error instanceof AppError) {
    res.status(error.status).json({
      error: {
        message: error.message,
        details: error.details,
      },
    });
    return;
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    res.status(400).json({
      error: {
        message: 'El cuerpo de la solicitud no contiene JSON válido.',
        details: [],
      },
    });
    return;
  }

  if (error?.name === 'ValidationError' || error?.name === 'CastError') {
    res.status(400).json({
      error: {
        message: 'Los datos enviados no son válidos.',
        details: [],
      },
    });
    return;
  }

  console.error('Unexpected API error:', error?.name || 'UnknownError');
  res.status(500).json({
    error: {
      message: 'Ocurrió un error interno.',
      details: [],
    },
  });
}
