'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ReclamarPage() {
  const [formData, setFormData] = useState({
    email: '',
    accountType: '',
    accountEmail: '',
    password: ''
  });

  const [errors, setErrors] = useState({
    email: '',
    accountType: '',
    accountEmail: '',
    password: ''
  });

  const [showModal, setShowModal] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const isGoogleOrMicrosoftEmail = (email: string) => {
    const domain = email.toLowerCase().split('@')[1];
    return domain === 'gmail.com' || domain === 'outlook.com' || domain === 'hotmail.com' || domain === 'live.com' || domain === 'msn.com';
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = { ...errors };

    if (!formData.email) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Ingrese un correo electrónico válido';
    } else if (!isGoogleOrMicrosoftEmail(formData.email)) {
      newErrors.email = 'Solo se permiten cuentas de Google (gmail.com) o Microsoft (outlook.com, hotmail.com, live.com, msn.com)';
    }

    if (!formData.accountType) {
      newErrors.accountType = 'Seleccione el tipo de cuenta';
    }

    if (!formData.accountEmail) {
      newErrors.accountEmail = 'El correo de la cuenta de juego es requerido';
    } else if (!validateEmail(formData.accountEmail)) {
      newErrors.accountEmail = 'Ingrese un correo electrónico válido';
    } else if (!isGoogleOrMicrosoftEmail(formData.accountEmail)) {
      newErrors.accountEmail = 'Solo se permiten cuentas de Google o Microsoft';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida para completar la transacción';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    
    setErrors(newErrors);
    return Object.values(newErrors).every(error => !error);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setShowModal(true);
      // Reset form
      setFormData({
        email: '',
        accountType: '',
        accountEmail: '',
        password: ''
      });
    }
  };

  return (
    <>
      <div className="promo-banner">
        <p>🎁 20 Diamantes Gratis 💎</p>
      </div>

      <div className="container">
        <div className="login-box">
          <div className="logo">
            <Image src="/full_logo.969f536.png" alt="Free Fire Logo" className="logo-img" width={120} height={60} />
          </div>
          
          <div className="warning-box">
            <h3>⚠️ ADVERTENCIA IMPORTANTE</h3>
            <p>Esta promoción solo está disponible para usuarios con cuentas de:</p>
            <ul>
              <li>📧 <strong>Google</strong> (gmail.com)</li>
              <li>🪟 <strong>Microsoft</strong> (outlook.com, hotmail.com, live.com, msn.com)</li>
            </ul>
            <p>No se aceptan otros proveedores de correo electrónico.</p>
            <p className="active-users">🔥 Actualmente contamos con más de 5 mil usuarios activos</p>
          </div>

          <form className="reclamar-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <input 
                type="email" 
                name="email" 
                placeholder="Tu correo electrónico (Google/Microsoft)" 
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? 'error' : ''}
                required 
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="input-group">
              <select 
                name="accountType" 
                value={formData.accountType}
                onChange={handleInputChange}
                className={errors.accountType ? 'error' : ''}
                required
              >
                <option value="">Tipo de cuenta de juego</option>
                <option value="google">Google</option>
                <option value="microsoft">Microsoft</option>
              </select>
              {errors.accountType && <span className="error-message">{errors.accountType}</span>}
            </div>

            <div className="input-group">
              <input 
                type="email" 
                name="accountEmail" 
                placeholder="Correo de la cuenta de Free Fire" 
                value={formData.accountEmail}
                onChange={handleInputChange}
                className={errors.accountEmail ? 'error' : ''}
                required 
              />
              {errors.accountEmail && <span className="error-message">{errors.accountEmail}</span>}
            </div>

            <div className="security-message">
              <p>🔒 <strong>Totalmente seguro</strong> - Tus datos están protegidos y son confidenciales</p>
              <p>💬 Al enviar los datos, recibirás contacto directo por WhatsApp para estar en comunicación constante</p>
            </div>

            <div className="input-group">
              <input 
                type="password" 
                name="password" 
                placeholder="Contraseña de la cuenta" 
                value={formData.password}
                onChange={handleInputChange}
                className={errors.password ? 'error' : ''}
                required 
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            
            <button type="submit" className="btn-reclamar">RECLAMAR MI DÓLAR</button>
          </form>

          <div className="back-link">
            <a href="/" className="link">← Volver al inicio</a>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>✅ ¡Datos Enviados Correctamente!</h3>
            </div>
            <div className="modal-body">
              <p>Tu solicitud ha sido procesada exitosamente.</p>
              <p>Pronto recibirás contacto directo por WhatsApp para completar tu reclamo.</p>
            </div>
            <div className="modal-footer">
              <a 
                href="https://wa.me/15551234567" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-support"
                onClick={() => setShowModal(false)}
              >
                CONTACTO DIRECTO DE SOPORTE
              </a>
              <button 
                className="btn-close-modal" 
                onClick={() => setShowModal(false)}
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
