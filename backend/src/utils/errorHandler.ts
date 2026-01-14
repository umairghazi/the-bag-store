import { Response } from 'express';

export const handleError = (error: any, res: Response): void => {
  console.error('Error:', error);

  if (error.name === 'ValidationError') {
    res.status(400).json({
      error: 'Validation error',
      details: error.message,
    });
    return;
  }

  if (error.name === 'MongoError' && error.code === 11000) {
    // Duplicate key error
    res.status(409).json({
      error: 'Duplicate entry',
      details: 'This record already exists',
    });
    return;
  }

  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
};
