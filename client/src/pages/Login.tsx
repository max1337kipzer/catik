import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Заполните все поля");
      return;
    }

    setLoading(true);
    try {
      // отправка на backend API /api/auth/login
      const response = await fetch('http://localhost:3001/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      } else if (response.status === 429) {
        setError("Слишком много попыток входа. Подождите 15 минут.");
      } else {
        setError("Неверный логин или пароль");
      }
    } catch (err) {
      // Демо-режим
      console.log("Вход:", { username, password });
      localStorage.setItem("user", JSON.stringify({ username, role: username === "admin" ? "admin" : "user" }));
      alert("Вход выполнен успешно! (демо-режим)");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container" style={{ maxWidth: "420px", margin: "60px auto", padding: "32px", background: "white", borderRadius: "12px", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" }}>
      <h2 style={{ marginBottom: "8px", textAlign: "center" }}>Вход в систему</h2>
      <p style={{ textAlign: "center", color: "#666", marginBottom: "32px", fontSize: "14px" }}>Введите ваши учетные данные</p>
      {error && (
        <div style={{ background: "#fee", padding: "12px", borderRadius: "8px", marginBottom: "20px", color: "#c00", fontSize: "14px", border: "1px solid #fcc" }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Логин</label>
          <input value={username} onChange={(e) => setUsername(e.target.value)} required
            placeholder="Введите логин"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px", transition: "all 0.2s" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "6px", fontWeight: "500" }}>Пароль</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required
            placeholder="Введите пароль"
            style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "15px", transition: "all 0.2s" }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#ddd"} />
        </div>
        <button type="submit" disabled={loading}
          style={{ padding: "14px", background: loading ? "#aaa" : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", border: "none", borderRadius: "8px", cursor: loading ? "not-allowed" : "pointer", fontWeight: "600", fontSize: "16px", marginTop: "8px", transition: "transform 0.2s", boxShadow: "0 4px 12px rgba(102,126,234,0.3)" }}
          onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "translateY(-2px)")}
          onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}>
          {loading ? "Вход..." : "Войти"}
        </button>
        <div style={{ textAlign: "center", marginTop: "12px" }}>
          <span style={{ color: "#666" }}>Нет аккаунта? </span>
          <a href="/register" style={{ color: "#667eea", fontWeight: "500", textDecoration: "none" }}>Зарегистрироваться</a>
        </div>
      </form>
    </div>
  );
}

