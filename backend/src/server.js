import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const port = Number(process.env.PORT) || 3000;

connectDB().catch((error) => {
  console.error('Initial MongoDB connection failed; API remains available.', error.name);
});

app.listen(port, () => {
  console.info(`Stock Control API listening on port ${port}.`);
});
