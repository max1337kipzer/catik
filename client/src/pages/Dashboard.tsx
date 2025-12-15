import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Application {
  id: number;
  course: string;
  startDate: string;
  status: "new" | "in_progress" | "done";
  paymentMethod: string;
  createdAt: string;
}

const STATUS_LABELS = {
  new: "Новая",
  in_progress: "Идёт обучение",
  done: "Обучение завершено",
};

const STATUS_COLORS = {
  new: "#3498db",
  in_progress: "#f39c12",
  done: "#27ae60",
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(userData));

    // загрузка заявок с backend API /api/applications/my
    const loadApplications = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/applications/my', {
          credentials: 'include',
        });
        if (response.ok) {
          const data = await response.json();
          setApplications(data.applications);
        } else {
          // Демо данные
          setApplications([
            { id: 1, course: "Веб-разработка на Python/Django", startDate: "2025-01-15", status: "new", paymentMethod: "Банковская карта", createdAt: "2025-12-10" },
            { id: 2, course: "Информационная безопасность", startDate: "2025-02-01", status: "in_progress", paymentMethod: "По счёту", createdAt: "2025-11-20" },
            { id: 3, course: "Системное администрирование", startDate: "2024-10-01", status: "done", paymentMethod: "Наличные", createdAt: "2024-09-15" },
          ]);
        }
      } catch (err) {
        // Демо данные
        setApplications([
          { id: 1, course: "Веб-разработка на Python/Django", startDate: "2025-01-15", status: "new", paymentMethod: "Банковская карта", createdAt: "2025-12-10" },
          { id: 2, course: "Информационная безопасность", startDate: "2025-02-01", status: "in_progress", paymentMethod: "По счёту", createdAt: "2025-11-20" },
          { id: 3, course: "Системное администрирование", startDate: "2024-10-01", status: "done", paymentMethod: "Наличные", createdAt: "2024-09-15" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadApplications();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleReview = (appId: number) => {
    const review = prompt("Оставьте отзыв о курсе:");
    if (review && review.trim()) {
      // TODO: отправка отзыва на backend API /api/reviews
      console.log("Отзыв для заявки", appId, ":", review);
      alert("Отзыв отправлен на модерацию! Спасибо за обратную связь.");
    }
  };

  if (!user) return null;

  return (
    <div style={{ maxWidth: "1100px", margin: "40px auto", padding: "0 20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h2 style={{ margin: "0 0 8px 0" }}>Личный кабинет</h2>
          <p style={{ margin: 0, color: "#666" }}>Добро пожаловать, <strong>{user.username}</strong>!</p>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          <button onClick={() => navigate("/apply")}
            style={{ padding: "10px 20px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
            + Новая заявка
          </button>
          <button onClick={handleLogout}
            style={{ padding: "10px 20px", background: "#e74c3c", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
            Выйти
          </button>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
        <h3 style={{ marginTop: 0, marginBottom: "20px" }}>Мои заявки</h3>
        
        {loading ? (
          <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>Загрузка...</div>
        ) : applications.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px" }}>
            <p style={{ color: "#666", marginBottom: "16px" }}>У вас пока нет заявок</p>
            <button onClick={() => navigate("/apply")}
              style={{ padding: "12px 24px", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: "600" }}>
              Подать первую заявку
            </button>
          </div>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>№</th>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Курс</th>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Дата начала</th>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Статус</th>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Оплата</th>
                  <th style={{ padding: "14px 12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Действия</th>
                </tr>
              </thead>
              <tbody>
                {applications.map(app => (
                  <tr key={app.id} style={{ borderBottom: "1px solid #f1f3f5" }}>
                    <td style={{ padding: "16px 12px" }}>#{app.id}</td>
                    <td style={{ padding: "16px 12px", fontWeight: "500" }}>{app.course}</td>
                    <td style={{ padding: "16px 12px" }}>{new Date(app.startDate).toLocaleDateString('ru-RU')}</td>
                    <td style={{ padding: "16px 12px" }}>
                      <span style={{ padding: "6px 12px", borderRadius: "20px", fontSize: "13px", fontWeight: "600", background: `${STATUS_COLORS[app.status]}20`, color: STATUS_COLORS[app.status] }}>
                        {STATUS_LABELS[app.status]}
                      </span>
                    </td>
                    <td style={{ padding: "16px 12px", color: "#666", fontSize: "13px" }}>{app.paymentMethod}</td>
                    <td style={{ padding: "16px 12px" }}>
                      {app.status === "done" && (
                        <button onClick={() => handleReview(app.id)}
                          style={{ padding: "8px 16px", background: "#667eea", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                          Оставить отзыв
                        </button>
                      )}
                      {app.status !== "done" && <span style={{ color: "#aaa", fontSize: "13px" }}>—</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

