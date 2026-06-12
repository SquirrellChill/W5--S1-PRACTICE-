import { useEffect, useState } from 'react';
import axios from 'axios';

function SafeFetch() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null); 

  useEffect(() => {
    axios.get('http://localhost:5000/articles')
      .then(res => {
        setArticles(res.data);
      })
      .catch(err => {
        setError(err.message); 
      })
      .finally(() => {
        setLoading(false); 
      });
  }, []);

  if (loading) return < p >Loading...</ p >; 
  if (error) return < p style={{ color: 'red' }}>Error: {error}</ p >;

  return < p >Loaded {articles.length} articles.</ p >;
}

export default SafeFetch;