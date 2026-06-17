import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    bloodType: 'A+',
    role: 'donor',
    location: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        login({ _id: data._id, name: data.name, email: data.email, role: data.role }, data.token);
        navigate('/dashboard');
      } else {
        // If it's a 500 Server Error from our backend, it sends { message: 'Server Error', error: error.message }
        const errorMessage = data.error ? `${data.message}: ${data.error}` : (data.message || 'Registration failed');
        setError(errorMessage);
      }
    } catch (err) {
      setError(`Network/Parsing error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="auth-container">
      <div className="card glass-panel auth-card" style={{ maxWidth: '600px' }}>
        <div className="auth-header">
          <h2>Join Blood Bridge</h2>
          <p className="text-muted">Create an account to save lives or request blood.</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Full Name / Hospital Name</label>
            <input type="text" name="name" className="form-input" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-input" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input type="password" name="password" className="form-input" value={formData.password} onChange={handleChange} required minLength="6" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Blood Type</label>
              <select name="bloodType" className="form-select" value={formData.bloodType} onChange={handleChange}>
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Role</label>
              <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
                <option value="donor">Individual Donor</option>
                <option value="recipient">Recipient / Hospital</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">City, State (Location)</label>
            <input type="text" name="location" className="form-input" value={formData.location} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center text-muted" style={{ marginTop: '2rem' }}>
          Already have an account? <Link to="/login" className="text-primary">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
