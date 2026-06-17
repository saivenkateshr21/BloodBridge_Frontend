import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      <section className="hero container">
        <div className="hero-glow"></div>
        <h1>Bridge the gap. <span>Save lives.</span></h1>
        <p>
          Blood Bridge connects heroic donors with patients in urgent need. 
          Join our network today and become the lifeline your community depends on.
        </p>
        <div className="flex gap-4" style={{ justifyContent: 'center' }}>
          <Link to="/register" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Become a Donor
          </Link>
          <Link to="/requests" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            View Active Requests
          </Link>
        </div>
      </section>

      <section className="container mb-4">
        <div className="card-grid">
          <div className="card glass-panel text-center" style={{ padding: '3rem 2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🩸</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>1. Register</h3>
            <p className="text-muted">Sign up quickly as a donor or a recipient hospital/patient.</p>
          </div>
          <div className="card glass-panel text-center" style={{ padding: '3rem 2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>2. Connect</h3>
            <p className="text-muted">Our platform matches specific blood types with nearby requests.</p>
          </div>
          <div className="card glass-panel text-center" style={{ padding: '3rem 2rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>❤️</div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>3. Save Lives</h3>
            <p className="text-muted">Coordinate directly and provide the gift of life.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
