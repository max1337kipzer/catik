import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    password2: "",
    fio: "",
    phone: "",
    email: "",
    agreePd: false,
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: string[] = [];

    if (formData.password !== formData.password2) {
      newErrors.push("Пароли не совпадают");
    }
    if (!formData.agreePd) {
      newErrors.push("Необходимо согласие на обработку ПД");
    }
    if (formData.password.length < 8) {
      newErrors.push("Пароль должен быть не менее 8 символов");
    }
    if (!/^[a-zA-Z0-9_-]{3,20}$/.test(formData.username)) {
      newErrors.push("Логин должен быть от 3 до 20 символов (латиница, цифры, _ -)")
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      // отправка на backend API /api/auth/register
      const response = await fetch('http://localhost:3001/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        alert("Регистрация успешна! Войдите в систему.");
        navigate("/login");
      } else {
        const data = await response.json();
        setErrors([data.message || "Ошибка регистрации"]);
      }
    } catch (err) {
      console.log("Регистрация (демо):", formData);
      alert("Регистрация успешна! (демо-режим)");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: "500px", margin: "40px auto", padding: "24px", background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
      <h2 style={{ marginBottom: "24px", textAlign: "center" }}>Регистрация нового пользователя</h2>
      {errors.length > 0 && (
        <div style={{ background: "#fee", padding: "12px", borderRadius: "8px", marginBottom: "16px", border: "1px solid #fcc" }}>
          {errors.map((err, i) => <div key={i} style={{color: "#c00", fontSize: "14px"}}>{err}</div>)}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Логин *</label>
          <input name="username" value={formData.username} onChange={handleChange} required
            placeholder="ivan_petrov"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px", transition: "border 0.2s" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>ФИО *</label>
          <input name="fio" value={formData.fio} onChange={handleChange} required
            placeholder="Иванов Иван Иванович"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Телефон *</label>
          <input name="phone" type="tel" value={formData.phone} onChange={handleChange} required
            placeholder="+7 (999) 123-45-67"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Email *</label>
          <input name="email" type="email" value={formData.email} onChange={handleChange} required
            placeholder="ivan@example.com"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Пароль *</label>
          <input name="password" type="password" value={formData.password} onChange={handleChange} required
            placeholder="Минимум 8 символов"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Повторите пароль *</label>
          <input name="password2" type="password" value={formData.password2} onChange={handleChange} required
            placeholder="Повторите пароль"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
          <input name="agreePd" type="checkbox" checked={formData.agreePd} onChange={handleChange}
            style={{ marginTop: "4px", width: "18px", height: "18px", cursor: "pointer" }} />
          <label style={{ fontSize: "14px", lineHeight: "1.5", cursor: "pointer" }} onClick={() => setFormData(p => ({...p, agreePd: !p.agreePd}))}>
            Согласие на обработку персональных данных в соответствии с 152-ФЗ *
          </label>
        </div>
        <button type="submit" disabled={loading}
          style={{ padding: "14px", background: loading ? "#aaa" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", border: "none", borderRadius: "8px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "600", fontSize: "16px", transition: "transform 0.2s", boxShadow: "0 4px 12px rgba(102,126,234,0.3)" }}
          onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
          {loading ? "Регистрация..." : "Зарегистрироваться"}
        </button>
        <div style={{ textAlign: "center", marginTop: "8px" }}>
          <span style={{ color: "#666" }}>Уже есть аккаунт? </span>
          <a href="/login" style={{ color: "#667eea", fontWeight: "500", textDecoration: "none" }}>Войти</a>
        </div>
      </form>
    </div>
  );
}

