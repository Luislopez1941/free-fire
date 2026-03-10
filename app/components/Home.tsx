import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section id="home" className="home-section">
      <div className="home-background">
        <Image 
          src="https://freefiremobile-a.akamaihd.net/common/web_event/official2.ff.garena.all/img/20228/aacb9ce16f318641d7ac5d8b4a44f2c6.jpg" 
          alt="Free Fire Background" 
          fill
          className="home-bg-image"
          priority
        />
        <div className="home-overlay"></div>
      </div>
      <div className="home-content">
        <h1 className="home-title">Obtén tu Bono de $1 en Diamantes</h1>
        <p className="home-subtitle">Reclama tu regalo especial como nuevo usuario</p>
        <Link href="/reclamar" className="btn-obtener">RECLAMAR BONO</Link>
      </div>
    </section>
  );
}
