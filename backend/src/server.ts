import express, { Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import taskRoutes from './routes/task.routes';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

app.get('/', (_req: Request, res: Response) => {
  res.json({ message: 'API + Supabase พร้อมแล้ว 🚀' });
});

app.use('/api/tasks', taskRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ message: 'ไม่เจอ path นี้นะ 😅' });
});

app.listen(Number(PORT), '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

