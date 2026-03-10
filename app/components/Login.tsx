'use client';

import Image from "next/image";
import { FormEvent } from "react";

export default function Login() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email');
    const password = formData.get('password');
    
    if (email && password) {
      alert('¡Bienvenido a Free Fire!');
    }
  };

  return (
    <div className="container">
      <div className="login-box">
        <div className="logo">
          <Image src="/full_logo.969f536.png" alt="Free Fire Logo" className="logo-img" width={120} height={60} />
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="email" id="email" name="email" placeholder="Correo electrónico" required />
          </div>
          <div className="input-group">
            <input type="password" id="password" name="password" placeholder="Contraseña" required />
          </div>
          <button type="submit" className="btn-login">INICIAR SESIÓN</button>
          <div className="links">
            <a href="#" className="link">¿Olvidaste tu contraseña?</a>
          </div>
        </form>
      </div>
    </div>
  );
}
