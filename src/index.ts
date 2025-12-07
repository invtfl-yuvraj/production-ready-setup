import express, { type Request, type Response } from 'express';

import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req: Request, res: Response) => {
  res.send('API is running 🚀');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

{
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
}
