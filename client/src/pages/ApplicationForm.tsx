import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const COURSES = [
  { id: 1, title: "Веб-разработка на Python/Django", price: 45000, duration: "3 месяца" },
  { id: 2, title: "Системное администрирование Windows Server", price: 38000, duration: "2 месяца" },
  { id: 3, title: "Информационная безопасность", price: 52000, duration: "4 месяца" },
  { id: 4, title: "Управление проектами (Agile/Scrum)", price: 35000, duration: "2 месяца" },
];

export default function ApplicationForm() {
  const navigate = useNavigate();
  const [courseId, setCourseId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      alert("Необходима авторизация для подачи заявки");
      navigate("/login");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setLoading(true);
    try {
      // отправка на backend API /api/applications
      const response = await fetch('http://localhost:3001/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ courseId, startDate, paymentMethod }),
      });

      if (response.ok) {
        alert("Заявка успешно создана!");
        navigate("/dashboard");
      } else {
        alert("Ошибка при создании заявки");
      }
    } catch (err) {
      console.log("Заявка (демо):", { courseId, startDate, paymentMethod });
      alert("Заявка успешно создана! (демо-режим)");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const selectedCourse = COURSES.find(c => c.id === Number(courseId));

  return (
    <div className="form-container" style={{ maxWidth: "600px", margin: "40px auto", padding: "32px", background: "white", borderRadius: "12px", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
      <h2 style={{ marginBottom: "8px" }}>Подача заявки на курс</h2>
      <p style={{ color: "#666", marginBottom: "32px", fontSize: "14px" }}>Выберите курс и укажите дату начала обучения</p>
      
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Выберите курс *</label>
          <select value={courseId} onChange={(e) => setCourseId(e.target.value)} required
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px", cursor: "pointer", background: "white" }}>
            <option value="">-- Выберите курс --</option>
            {COURSES.map(c => (
              <option key={c.id} value={c.id}>{c.title}</option>
            ))}
          </select>
          {selectedCourse && (
            <div style={{ marginTop: "12px", padding: "16px", background: "#f8f9fa", borderRadius: "8px", border: "1px solid #e9ecef" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontWeight: "500" }}>Стоимость:</span>
                <span style={{ fontSize: "18px", fontWeight: "600", color: "#667eea" }}>{selectedCourse.price.toLocaleString()} ₽</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#666" }}>
                <span>Длительность:</span>
                <span>{selectedCourse.duration}</span>
              </div>
            </div>
          )}
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Дата начала обучения *</label>
          <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required
            min={new Date().toISOString().split('T')[0]}
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }} />
          <small style={{ color: "#666", fontSize: "13px", marginTop: "4px", display: "block" }}>Обучение начнется не ранее указанной даты</small>
        </div>
        
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontWeight: "500" }}>Способ оплаты *</label>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { value: "card", label: "Банковская карта", icon: "💳" },
              { value: "invoice", label: "По счёту (для юр. лиц)", icon: "📄" },
              { value: "cash", label: "Наличные в офисе", icon: "💵" },
            ].map(method => (
              <label key={method.value} style={{ display: "flex", alignItems: "center", padding: "12px", border: "2px solid", borderColor: paymentMethod === method.value ? "#667eea" : "#e9ecef", borderRadius: "8px", cursor: "pointer", transition: "all 0.2s", background: paymentMethod === method.value ? "#f0f4ff" : "white" }}>
                <input type="radio" name="paymentMethod" value={method.value} checked={paymentMethod === method.value}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  style={{ marginRight: "12px", width: "20px", height: "20px", cursor: "pointer" }} />
                <span style={{ fontSize: "24px", marginRight: "12px" }}>{method.icon}</span>
                <span style={{ fontWeight: paymentMethod === method.value ? "600" : "400" }}>{method.label}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" disabled={loading}
          style={{ padding: "16px", background: loading ? "#aaa" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", border: "none", borderRadius: "8px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "600", fontSize: "16px", marginTop: "12px", transition: "transform 0.2s", boxShadow: "0 4px 12px rgba(102,126,234,0.3)" }}
          onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
          {loading ? "Отправка..." : "Отправить заявку"}
        </button>
      </form>
    </div>
  );
}

