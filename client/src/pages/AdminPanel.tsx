import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface Application {
  id: number;
  user: string;
  course: string;
  startDate: string;
  status: "new" | "in_progress" | "done";
  paymentMethod: string;
  createdAt: string;
}

interface Review {
  id: number;
  user: string;
  course: string;
  text: string;
  approved: boolean;
  createdAt: string;
}

export default function AdminPanel() {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<"applications" | "reviews">("applications");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/login");
      return;
    }
    const userData = JSON.parse(user);
    if (userData.role !== "admin") {
      alert("Доступ запрещён. Только для администраторов.");
      navigate("/");
      return;
    }

    // TODO: загрузка всех заявок и отзывов с backend API
    setApplications([
      { id: 1, user: "ivan_petrov", course: "Веб-разработка на Python/Django", startDate: "2025-01-15", status: "new", paymentMethod: "Банковская карта", createdAt: "2025-12-10" },
      { id: 2, user: "maria_sidorova", course: "Информационная безопасность", startDate: "2025-02-01", status: "in_progress", paymentMethod: "По счёту", createdAt: "2025-11-20" },
      { id: 3, user: "alexey_kozlov", course: "Системное администрирование", startDate: "2024-10-01", status: "done", paymentMethod: "Наличные", createdAt: "2024-09-15" },
      { id: 4, user: "olga_ivanova", course: "Управление проектами", startDate: "2025-01-20", status: "new", paymentMethod: "Банковская карта", createdAt: "2025-12-12" },
    ]);

    setReviews([
      { id: 1, user: "alexey_kozlov", course: "Системное администрирование", text: "Отличный курс! Всё понятно и структурировано. Преподаватель профессионал своего дела.", approved: false, createdAt: "2025-12-01" },
      { id: 2, user: "dmitry_smirnov", course: "Веб-разработка", text: "Рекомендую! Много практики.", approved: true, createdAt: "2025-11-28" },
    ]);
  }, [navigate]);

  const handleStatusChange = async (appId: number, newStatus: string) => {
    // TODO: отправка на backend API /api/admin/applications/:id/status
    setApplications(prev => prev.map(app => 
      app.id === appId ? { ...app, status: newStatus as any } : app
    ));
    console.log("Статус изменён:", appId, newStatus);
  };

  const handleApproveReview = async (reviewId: number) => {
    // TODO: отправка на backend API /api/admin/reviews/:id/approve
    setReviews(prev => prev.map(rev => 
      rev.id === reviewId ? { ...rev, approved: true } : rev
    ));
  };

  const handleRejectReview = async (reviewId: number) => {
    // TODO: отправка на backend API /api/admin/reviews/:id/reject
    if (confirm("Вы уверены, что хотите отклонить этот отзыв?")) {
      setReviews(prev => prev.filter(rev => rev.id !== reviewId));
    }
  };

  const filteredApps = applications.filter(app => {
    const matchesFilter = !filter || app.status === filter;
    const matchesSearch = !search || app.user.toLowerCase().includes(search.toLowerCase()) || app.course.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ marginBottom: "8px" }}>Панель администратора</h2>
      <p style={{ color: "#666", marginBottom: "32px" }}>Управление заявками и отзывами</p>

      <div style={{ display: "flex", gap: "16px", marginBottom: "24px", borderBottom: "2px solid #f1f3f5" }}>
        <button onClick={() => setActiveTab("applications")}
          style={{ padding: "12px 24px", background: "transparent", border: "none", borderBottom: activeTab === "applications" ? "3px solid #667eea" : "3px solid transparent", cursor: "pointer", fontWeight: "600", color: activeTab === "applications" ? "#667eea" : "#666", marginBottom: "-2px" }}>
          Заявки ({applications.length})
        </button>
        <button onClick={() => setActiveTab("reviews")}
          style={{ padding: "12px 24px", background: "transparent", border: "none", borderBottom: activeTab === "reviews" ? "3px solid #667eea" : "3px solid transparent", cursor: "pointer", fontWeight: "600", color: activeTab === "reviews" ? "#667eea" : "#666", marginBottom: "-2px" }}>
          Отзывы ({reviews.filter(r => !r.approved).length} на модерации)
        </button>
      </div>

      {activeTab === "applications" && (
        <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
            <input type="text" placeholder="Поиск по пользователю или курсу..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{ flex: "1", minWidth: "250px", padding: "10px 14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px" }} />
            <select value={filter} onChange={(e) => setFilter(e.target.value)}
              style={{ padding: "10px 14px", border: "1px solid #ddd", borderRadius: "8px", fontSize: "14px", cursor: "pointer" }}>
              <option value="">Все статусы</option>
              <option value="new">Новые</option>
              <option value="in_progress">В процессе</option>
              <option value="done">Завершённые</option>
            </select>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#f8f9fa", textAlign: "left" }}>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>ID</th>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Пользователь</th>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Курс</th>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Дата начала</th>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Оплата</th>
                  <th style={{ padding: "12px", borderBottom: "2px solid #e9ecef", fontWeight: "600" }}>Изменить статус</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map(app => (
                  <tr key={app.id} style={{ borderBottom: "1px solid #f1f3f5" }}>
                    <td style={{ padding: "14px 12px" }}>#{app.id}</td>
                    <td style={{ padding: "14px 12px", fontWeight: "500" }}>{app.user}</td>
                    <td style={{ padding: "14px 12px" }}>{app.course}</td>
                    <td style={{ padding: "14px 12px" }}>{new Date(app.startDate).toLocaleDateString('ru-RU')}</td>
                    <td style={{ padding: "14px 12px", fontSize: "13px", color: "#666" }}>{app.paymentMethod}</td>
                    <td style={{ padding: "14px 12px" }}>
                      <select value={app.status} onChange={(e) => handleStatusChange(app.id, e.target.value)}
                        style={{ padding: "6px 10px", borderRadius: "6px", border: "1px solid #ddd", fontSize: "13px", cursor: "pointer", fontWeight: "500" }}>
                        <option value="new">Новая</option>
                        <option value="in_progress">Идёт обучение</option>
                        <option value="done">Завершено</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "reviews" && (
        <div style={{ background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
          {reviews.length === 0 ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>Нет отзывов для модерации</div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {reviews.map(rev => (
                <div key={rev.id} style={{ padding: "20px", border: "1px solid #e9ecef", borderRadius: "8px", background: rev.approved ? "#f0fff4" : "#fff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                    <div>
                      <div style={{ fontWeight: "600", marginBottom: "4px" }}>{rev.user}</div>
                      <div style={{ fontSize: "13px", color: "#666" }}>{rev.course}</div>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      {!rev.approved && (
                        <>
                          <button onClick={() => handleApproveReview(rev.id)}
                            style={{ padding: "6px 12px", background: "#27ae60", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                            ✓ Одобрить
                          </button>
                          <button onClick={() => handleRejectReview(rev.id)}
                            style={{ padding: "6px 12px", background: "#e74c3c", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "13px", fontWeight: "600" }}>
                            ✕ Отклонить
                          </button>
                        </>
                      )}
                      {rev.approved && (
                        <span style={{ padding: "6px 12px", background: "#27ae60", color: "white", borderRadius: "6px", fontSize: "13px", fontWeight: "600" }}>
                          ✓ Одобрен
                        </span>
                      )}
                    </div>
                  </div>
                  <p style={{ margin: 0, lineHeight: "1.6", color: "#333" }}>{rev.text}</p>
                  <div style={{ marginTop: "12px", fontSize: "12px", color: "#999" }}>Дата: {new Date(rev.createdAt).toLocaleDateString('ru-RU')}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

