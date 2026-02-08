import express from 'express';
import { Request } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app = express();
app.use(cors<Request>());
app.use(express.json());

app.get('/', (_req, res) => {
  res.status(200).json({ status: 'ok', message: 'Cybersec API running' });
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.post('/echo', (req, res) => {
  res.status(200).json({ received: req.body });
});

const port = Number(process.env.PORT ?? 8080);

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Server listening on port ${port}`);
});
