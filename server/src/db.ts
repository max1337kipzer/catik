import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');

// Убедимся, что папка существует
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

interface User {
  username: string;
  passwordHash: string;
  fio: string;
  phone: string;
  email: string;
  role: 'user' | 'admin';
}

interface Application {
  id: number;
  userId: string;
  courseId: number;
  courseName: string;
  startDate: string;
  paymentMethod: string;
  status: 'new' | 'in_progress' | 'done';
  createdAt: string;
}

interface Review {
  id: number;
  applicationId: number;
  userId: string;
  text: string;
  approved: boolean;
  createdAt: string;
}

class Database {
  private usersFile = path.join(DATA_DIR, 'users.json');
  private applicationsFile = path.join(DATA_DIR, 'applications.json');
  private reviewsFile = path.join(DATA_DIR, 'reviews.json');
  private counterFile = path.join(DATA_DIR, 'counter.json');

  private initFiles() {
    if (!fs.existsSync(this.usersFile)) {
      const adminHash = '$2b$10$6w.9V5DEe8mJGXF7S4Icqea8pbuiUm1nW8qHXUK2oTsiqRRVF4pn.';
      fs.writeFileSync(this.usersFile, JSON.stringify({
        admin: {
          username: 'admin',
          passwordHash: adminHash,
          fio: 'Администратор',
          phone: '+7-999-000-00-00',
          email: 'admin@korochki.est',
          role: 'admin'
        }
      }, null, 2));
    }
    
    if (!fs.existsSync(this.applicationsFile)) {
      fs.writeFileSync(this.applicationsFile, JSON.stringify({}, null, 2));
    }
    
    if (!fs.existsSync(this.reviewsFile)) {
      fs.writeFileSync(this.reviewsFile, JSON.stringify({}, null, 2));
    }

    if (!fs.existsSync(this.counterFile)) {
      fs.writeFileSync(this.counterFile, JSON.stringify({ applicationId: 1, reviewId: 1 }, null, 2));
    }
  }

  // Пользователи
  getUser(username: string): User | null {
    this.initFiles();
    const users = JSON.parse(fs.readFileSync(this.usersFile, 'utf-8'));
    return users[username] || null;
  }

  saveUser(user: User): void {
    this.initFiles();
    const users = JSON.parse(fs.readFileSync(this.usersFile, 'utf-8'));
    users[user.username] = user;
    fs.writeFileSync(this.usersFile, JSON.stringify(users, null, 2));
  }

  // Заявки
  saveApplication(app: Application): void {
    this.initFiles();
    const apps = JSON.parse(fs.readFileSync(this.applicationsFile, 'utf-8'));
    apps[app.id.toString()] = app;
    fs.writeFileSync(this.applicationsFile, JSON.stringify(apps, null, 2));
  }

  getApplicationById(id: number): Application | null {
    this.initFiles();
    const apps = JSON.parse(fs.readFileSync(this.applicationsFile, 'utf-8'));
    return apps[id.toString()] || null;
  }

  getUserApplications(userId: string): Application[] {
    this.initFiles();
    const apps = JSON.parse(fs.readFileSync(this.applicationsFile, 'utf-8'));
    return (Object.values(apps) as Application[]).filter((app: Application) => app.userId === userId);
  }

  getAllApplications(): Application[] {
    this.initFiles();
    const apps = JSON.parse(fs.readFileSync(this.applicationsFile, 'utf-8'));
    return Object.values(apps) as Application[];
  }

  updateApplicationStatus(id: number, status: string): Application | null {
    this.initFiles();
    const apps = JSON.parse(fs.readFileSync(this.applicationsFile, 'utf-8'));
    if (apps[id.toString()]) {
      apps[id.toString()].status = status;
      fs.writeFileSync(this.applicationsFile, JSON.stringify(apps, null, 2));
      return apps[id.toString()];
    }
    return null;
  }

  // Отзывы
  saveReview(review: Review): void {
    this.initFiles();
    const reviews = JSON.parse(fs.readFileSync(this.reviewsFile, 'utf-8'));
    reviews[review.id.toString()] = review;
    fs.writeFileSync(this.reviewsFile, JSON.stringify(reviews, null, 2));
  }

  getAllReviews(): Review[] {
    this.initFiles();
    const reviews = JSON.parse(fs.readFileSync(this.reviewsFile, 'utf-8'));
    return Object.values(reviews) as Review[];
  }

  updateReviewStatus(id: number, approved: boolean): Review | null {
    this.initFiles();
    const reviews = JSON.parse(fs.readFileSync(this.reviewsFile, 'utf-8'));
    if (reviews[id.toString()]) {
      reviews[id.toString()].approved = approved;
      fs.writeFileSync(this.reviewsFile, JSON.stringify(reviews, null, 2));
      return reviews[id.toString()];
    }
    return null;
  }

  deleteReview(id: number): boolean {
    this.initFiles();
    const reviews = JSON.parse(fs.readFileSync(this.reviewsFile, 'utf-8'));
    if (reviews[id.toString()]) {
      delete reviews[id.toString()];
      fs.writeFileSync(this.reviewsFile, JSON.stringify(reviews, null, 2));
      return true;
    }
    return false;
  }

  // Счетчики
  getNextApplicationId(): number {
    this.initFiles();
    const counter = JSON.parse(fs.readFileSync(this.counterFile, 'utf-8'));
    const id = counter.applicationId;
    counter.applicationId++;
    fs.writeFileSync(this.counterFile, JSON.stringify(counter, null, 2));
    return id;
  }

  getNextReviewId(): number {
    this.initFiles();
    const counter = JSON.parse(fs.readFileSync(this.counterFile, 'utf-8'));
    const id = counter.reviewId;
    counter.reviewId++;
    fs.writeFileSync(this.counterFile, JSON.stringify(counter, null, 2));
    return id;
  }
}

export default new Database();
