import { useState, useEffect } from 'react';
import axios from 'axios';
import HijabCard from '../components/HijabCard';
import '../assets/styles.css';

const Home = () => {
  const [hijabs, setHijabs] = useState([]); // Initialize as empty array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHijabs = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/hijabs');
        
        // Ensure response data is an array
        if (Array.isArray(res.data)) {
          setHijabs(res.data);
        } else {
          throw new Error('Invalid data format received from server');
        }
      } catch (err) {
        setError(err.message || 'Failed to load hijab styles');
        console.error('Error fetching hijabs:', err);
      } finally {
        setLoading(false);
      }
    };
    
    fetchHijabs();
  }, []);

  if (loading) return <div className="container">Loading hijab styles...</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!hijabs.length) return <div className="container">No hijab styles found</div>;

  return (
    <div className="container">
      <h1>Hijab Styles Gallery</h1>
      <div className="hijabs-grid">
        {hijabs.map(hijab => (
          <HijabCard key={hijab._id} hijab={hijab} />
        ))}
      </div>
    </div>
  );
};

export default Home;