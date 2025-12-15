import express, { Request, Response } from 'express';
import db from '../db';

const router = express.Router();

// Middleware для проверки администратора
const isAdmin = (req: Request, res: Response, next: Function) => {
  const userRole = (req.session as any).userRole;
  if (userRole !== 'admin') {
    return res.status(403).json({ message: 'Доступ только для администраторов' });
  }
  next();
};

// Получить все заявки (админ)
router.get('/applications', isAdmin, (req: Request, res: Response) => {
  const allApplications = db.getAllApplications();
  res.json({ applications: allApplications });
});

// Обновить статус заявки (админ)
router.patch('/applications/:id', isAdmin, (req: Request, res: Response) => {
  const { status } = req.body;
  if (!['new', 'in_progress', 'done'].includes(status)) {
    return res.status(400).json({ message: 'Неверный статус' });
  }

  const app = db.updateApplicationStatus(parseInt(req.params.id), status);
  if (!app) {
    return res.status(404).json({ message: 'Заявка не найдена' });
  }

  res.json({ message: 'Статус обновлён', application: app });
});

// Получить все отзывы (админ)
router.get('/reviews', isAdmin, (req: Request, res: Response) => {
  const allReviews = db.getAllReviews();
  res.json({ reviews: allReviews });
});

// Одобрить отзыв
router.patch('/reviews/:id/approve', isAdmin, (req: Request, res: Response) => {
  const success = db.updateReviewStatus(parseInt(req.params.id), true);
  if (!success) {
    return res.status(404).json({ message: 'Отзыв не найден' });
  }

  res.json({ message: 'Отзыв одобрен' });
});

// Отклонить отзыв
router.patch('/reviews/:id/reject', isAdmin, (req: Request, res: Response) => {
  const success = db.deleteReview(parseInt(req.params.id));
  if (!success) {
    return res.status(404).json({ message: 'Отзыв не найден' });
  }

  res.json({ message: 'Отзыв отклонен' });
});

export default router;
