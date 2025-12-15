import express, { Request, Response } from 'express';
import db from '../db';

const router = express.Router();

// Курсы для регистрации
const courses = [
  { id: 1, title: 'Курс 1: React для начинающих', price: 5000, duration: '4 недели', level: 'Начинающий' },
  { id: 2, title: 'Курс 2: Node.js Backend', price: 6000, duration: '6 недель', level: 'Средний' },
  { id: 3, title: 'Курс 3: TypeScript Professional', price: 7000, duration: '8 недель', level: 'Продвинутый' },
  { id: 4, title: 'Курс 4: Full Stack Development', price: 9000, duration: '12 недель', level: 'Продвинутый' },
  { id: 5, title: 'Курс 5: DevOps и Docker', price: 8000, duration: '10 недель', level: 'Средний' },
];

// Получить все курсы
router.get('/courses', (req: Request, res: Response) => {
  res.json({ courses });
});

// Создать заявку
router.post('/', (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    return res.status(401).json({ message: 'Не авторизован' });
  }

  const { courseId, startDate, paymentMethod } = req.body;

  if (!courseId || !startDate || !paymentMethod) {
    return res.status(400).json({ message: 'Все поля обязательны' });
  }

  const course = courses.find(c => c.id === parseInt(courseId));
  if (!course) {
    return res.status(404).json({ message: 'Курс не найден' });
  }

  const app = {
    id: db.getNextApplicationId(),
    userId,
    courseId: parseInt(courseId),
    courseName: course.title,
    startDate,
    paymentMethod,
    status: 'new' as const,
    createdAt: new Date().toISOString()
  };

  db.saveApplication(app);

  res.status(201).json({ message: 'Заявка создана', application: app });
});

// Получить заявки пользователя
router.get('/my', (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    return res.status(401).json({ message: 'Не авторизован' });
  }

  const userApplications = db.getUserApplications(userId);

  res.json({ applications: userApplications });
});

// Получить заявку по ID
router.get('/:id', (req: Request, res: Response) => {
  const applicationId = parseInt(req.params.id);
  const applications = db.getAllApplications();
  const application = applications.find(app => app.id === applicationId);
  
  if (!application) {
    return res.status(404).json({ message: 'Заявка не найдена' });
  }

  res.json({ application });
});

export default router;
