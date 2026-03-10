'use client';

import { FormEvent } from "react";

export default function Contact() {
  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Mensaje enviado. Nos pondremos en contacto pronto.');
  };

  return (
    <section id="contacto" className="section contact-section">
      <div className="section-content">
        <h2 className="section-title">Contacto</h2>
        <div className="contact-content">
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="input-group">
              <input type="text" placeholder="Nombre completo" required />
            </div>
            <div className="input-group">
              <input type="email" placeholder="Correo electrónico" required />
            </div>
            <div className="input-group">
              <textarea placeholder="Mensaje" rows={5} required></textarea>
            </div>
            <button type="submit" className="btn-contact">Enviar Mensaje</button>
          </form>
          <div className="contact-info">
            <div className="info-item">
              <h4>Email</h4>
              <p>soporte@freefire.com</p>
            </div>
            <div className="info-item">
              <h4>WhatsApp</h4>
              <p>+1 (555) 123-4567</p>
            </div>
            <div className="info-item">
              <h4>Horario</h4>
              <p>Lunes a Domingo 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
