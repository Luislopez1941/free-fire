export default function Plans() {
  return (
    <section id="planes" className="section planes-section">
      <div className="section-content">
        <h2 className="section-title">Nuestros Planes</h2>
        <div className="planes-grid">
          <div className="plan-card">
            <h3>Plan Básico</h3>
            <div className="price">$9.99</div>
            <ul className="plan-features">
              <li>500 Diamantes</li>
              <li>Acceso a eventos especiales</li>
              <li>Soporte 24/7</li>
            </ul>
            <button className="btn-plan">Seleccionar</button>
          </div>
          <div className="plan-card featured">
            <div className="badge">Popular</div>
            <h3>Plan Premium</h3>
            <div className="price">$24.99</div>
            <ul className="plan-features">
              <li>1500 Diamantes</li>
              <li>Skins exclusivas</li>
              <li>Acceso VIP</li>
              <li>Soporte prioritario</li>
            </ul>
            <button className="btn-plan">Seleccionar</button>
          </div>
          <div className="plan-card">
            <h3>Plan Elite</h3>
            <div className="price">$49.99</div>
            <ul className="plan-features">
              <li>3500 Diamantes</li>
              <li>Todas las skins premium</li>
              <li>Pase de batalla gratis</li>
              <li>Acceso anticipado</li>
            </ul>
            <button className="btn-plan">Seleccionar</button>
          </div>
        </div>
      </div>
    </section>
  );
}
