import express, { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import db from '../db';

const router = express.Router();

// Регистрация
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { username, password, password2, fio, phone, email, agreePd } = req.body;

    // Валидация
    if (!username || !password || !password2 || !fio || !phone || !email) {
      return res.status(400).json({ message: 'Все поля обязательны' });
    }

    if (password !== password2) {
      return res.status(400).json({ message: 'Пароли не совпадают' });
    }

    if (password.length < 8) {
      return res.status(400).json({ message: 'Пароль должен быть минимум 8 символов' });
    }

    if (!agreePd) {
      return res.status(400).json({ message: 'Необходимо согласиться с политикой конфиденциальности' });
    }

    if (db.getUser(username)) {
      return res.status(409).json({ message: 'Пользователь уже существует' });
    }

    // Хеширование пароля
    const passwordHash = await bcrypt.hash(password, 10);

    // Сохранение пользователя
    db.saveUser({
      username,
      passwordHash,
      fio,
      phone,
      email,
      role: 'user'
    });

    // Сессия
    (req.session as any).userId = username;
    (req.session as any).userRole = 'user';

    res.status(201).json({
      message: 'Регистрация успешна',
      user: { username, fio, email, role: 'user' }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Внутренняя ошибка сервера' });
  }
});

// Вход
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Имя пользователя и пароль обязательны' });
    }

    const user = db.getUser(username);
    if (!user) {
      return res.status(401).json({ message: 'Неверные учётные данные' });
    }

    // Проверка пароля
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Неверные учётные данные' });
    }

    // Сессия
    (req.session as any).userId = username;
    (req.session as any).userRole = user.role;

    res.json({
      message: 'Вход успешен',
      user: { username, fio: user.fio, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Внутренняя ошибка сервера' });
  }
});

// Выход
router.post('/logout', (req: Request, res: Response) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Ошибка при выходе' });
    }
    res.json({ message: 'Выход успешен' });
  });
});

// Проверка сессии
router.get('/me', (req: Request, res: Response) => {
  const userId = (req.session as any).userId;
  if (!userId) {
    return res.status(401).json({ message: 'Не авторизован' });
  }

  const user = db.getUser(userId);
  if (!user) {
    return res.status(404).json({ message: 'Пользователь не найден' });
  }

  res.json({
    user: { username: user.username, fio: user.fio, email: user.email, role: user.role }
  });
});

export default router;
