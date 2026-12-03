import mongoose from 'mongoose';

export function getHealth(_req, res) {
  res.status(200).json({
    ok: true,
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
}
