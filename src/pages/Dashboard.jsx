import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    patientName: '',
    bloodTypeRequired: 'A+',
    unitsRequired: 1,
    urgency: 'Normal',
    hospitalName: '',
    hospitalLocation: '',
    contactNumber: ''
  });
  const [message, setMessage] = useState({ text: '', type: '' });
  const [loading, setLoading] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/requests', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ text: 'Blood request created successfully!', type: 'success' });
        setFormData({
          patientName: '', bloodTypeRequired: 'A+', unitsRequired: 1,
          urgency: 'Normal', hospitalName: '', hospitalLocation: '', contactNumber: ''
        });
      } else {
        setMessage({ text: data.message || 'Failed to create request', type: 'error' });
      }
    } catch (err) {
      setMessage({ text: 'Network error connecting to server', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '2.5rem' }}>Welcome, {user.name}</h2>
        <p className="text-muted">Manage your profile and blood requests here.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Profile Card */}
        <div className="card glass-panel" style={{ height: 'fit-content' }}>
          <h3>Your Profile</h3>
          <hr style={{ borderColor: 'var(--border-color)', margin: '1rem 0' }} />
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <li><strong>Email:</strong> {user.email}</li>
            <li><strong>Role:</strong> <span style={{ textTransform: 'capitalize' }}>{user.role}</span></li>
          </ul>
        </div>

        {/* Create Request Form */}
        <div className="card glass-panel">
          <h3>Create a Blood Request</h3>
          <p className="text-muted" style={{ marginBottom: '1.5rem' }}>Submit an urgent blood requirement to the community.</p>
          
          {message.text && (
            <div className="error-message" style={{ 
              backgroundColor: message.type === 'success' ? 'rgba(16, 185, 129, 0.1)' : '',
              color: message.type === 'success' ? '#10b981' : '',
              borderColor: message.type === 'success' ? 'rgba(16, 185, 129, 0.3)' : ''
            }}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Patient Name</label>
                <input type="text" name="patientName" className="form-input" value={formData.patientName} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Contact Number</label>
                <input type="text" name="contactNumber" className="form-input" value={formData.contactNumber} onChange={handleChange} required />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Blood Type</label>
                <select name="bloodTypeRequired" className="form-select" value={formData.bloodTypeRequired} onChange={handleChange}>
                  {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Units Needed</label>
                <input type="number" name="unitsRequired" className="form-input" value={formData.unitsRequired} onChange={handleChange} min="1" required />
              </div>
              <div className="form-group">
                <label className="form-label">Urgency</label>
                <select name="urgency" className="form-select" value={formData.urgency} onChange={handleChange}>
                  <option value="Normal">Normal</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Hospital Name</label>
              <input type="text" name="hospitalName" className="form-input" value={formData.hospitalName} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label">Hospital Location (Full Address)</label>
              <input type="text" name="hospitalLocation" className="form-input" value={formData.hospitalLocation} onChange={handleChange} required />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
