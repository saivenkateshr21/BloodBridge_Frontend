import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Requests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/requests');
        const data = await response.json();
        
        if (response.ok) {
          setRequests(data);
        } else {
          setError(data.message || 'Failed to fetch requests');
        }
      } catch (err) {
        setError('Network error connecting to server');
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  return (
    <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Active Blood Requests</h2>
          <p className="text-muted">Browse urgent requirements from hospitals and patients in need.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
      
      {loading ? (
        <p className="text-center text-muted mt-4">Loading active requests...</p>
      ) : requests.length === 0 ? (
        <div className="card glass-panel text-center mt-4" style={{ padding: '4rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
          <h3>No active requests!</h3>
          <p className="text-muted">There are currently no urgent blood requirements.</p>
        </div>
      ) : (
        <div className="card-grid">
          {requests.map(req => (
            <div key={req._id} className="card glass-panel">
              <div className="card-header">
                <span className={`badge ${req.urgency === 'Critical' ? 'badge-urgent' : 'badge-normal'}`}>
                  {req.urgency} Urgency
                </span>
                <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                  {req.bloodTypeRequired}
                </span>
              </div>
              
              <div style={{ marginTop: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.25rem' }}>{req.patientName}</h3>
                <p className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                  Requested by: {req.requester?.name || 'Unknown'}
                </p>
                
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                  <li><strong>Units Needed:</strong> {req.unitsRequired}</li>
                  <li><strong>Hospital:</strong> {req.hospitalName}</li>
                  <li><strong>Location:</strong> {req.hospitalLocation}</li>
                  <li><strong>Contact:</strong> {req.contactNumber}</li>
                  <li><strong>Status:</strong> <span style={{ color: req.status === 'Pending' ? '#f59e0b' : '#10b981' }}>{req.status}</span></li>
                </ul>
              </div>
              
              <div style={{ marginTop: 'auto', paddingTop: '1.5rem' }}>
                {user ? (
                  <button className="btn btn-primary" style={{ width: '100%' }}>
                    Contact & Donate
                  </button>
                ) : (
                  <p className="text-muted text-center" style={{ fontSize: '0.85rem' }}>
                    Please login to respond to this request.
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Requests;
