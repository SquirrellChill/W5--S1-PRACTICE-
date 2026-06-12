import { useEffect, useState } from 'react';
import axios from 'axios';

// Exercise 10 – Filter Articles by Journalist & Category
// Q1: Fetch journalists & categories for dropdowns
// Q2: Filter by journalist  → GET /journalists/:id/articles
// Q3: Filter by category    → GET /categories/:id/articles
// Q4 (Bonus): Combined filter → GET /articles?journalistId=X&categoryId=Y
function FilterArticles() {
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [selectedJournalistId, setSelectedJournalistId] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [loading, setLoading] = useState(false);

  // Q1 – On mount, load journalists and categories for dropdowns
  useEffect(() => {
    axios.get('http://localhost:5000/journalists')
      .then(res => setJournalists(res.data))
      .catch(err => console.error('Error loading journalists:', err));

    axios.get('http://localhost:5000/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error('Error loading categories:', err));
  }, []);

  // Q2 – Filter by journalist
  const handleJournalistChange = (e) => {
    const journalistId = e.target.value;
    setSelectedJournalistId(journalistId);
    setSelectedCategoryId(''); // reset the other filter

    if (!journalistId) {
      setArticles([]);
      return;
    }

    setLoading(true);
    axios.get(`http://localhost:5000/journalists/${journalistId}/articles`)
      .then(res => {
        setArticles(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  // Q3 – Filter by category
  const handleCategoryChange = (e) => {
    const categoryId = e.target.value;
    setSelectedCategoryId(categoryId);
    setSelectedJournalistId(''); // reset the other filter

    if (!categoryId) {
      setArticles([]);
      return;
    }

    setLoading(true);
    axios.get(`http://localhost:5000/categories/${categoryId}/articles`)
      .then(res => {
        setArticles(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  // Q4 (Bonus) – Apply both filters at once via query params
  const handleCombinedFilter = () => {
    if (!selectedJournalistId && !selectedCategoryId) {
      alert('Please select at least one filter.');
      return;
    }

    setLoading(true);
    axios.get('http://localhost:5000/articles', {
      params: {
        journalistId: selectedJournalistId || undefined,
        categoryId: selectedCategoryId || undefined,
      },
    })
      .then(res => {
        setArticles(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div>
      <h2>Filter Articles</h2>

      {/* Q2 – Journalist dropdown */}
      <div>
        <label>Filter by Journalist: </label>
        <select value={selectedJournalistId} onChange={handleJournalistChange}>
          <option value="">-- Select Journalist --</option>
          {journalists.map(j => (
            <option key={j.id} value={j.id}>
              {j.name}
            </option>
          ))}
        </select>
      </div>

      {/* Q3 – Category dropdown */}
      <div>
        <label>Filter by Category: </label>
        <select value={selectedCategoryId} onChange={handleCategoryChange}>
          <option value="">-- Select Category --</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Q4 – Bonus combined filter button */}
      <div style={{ marginTop: '8px' }}>
        <button onClick={handleCombinedFilter}>
          Apply Combined Filter (Bonus Q4)
        </button>
      </div>

      {/* Results */}
      <div style={{ marginTop: '16px' }}>
        {loading && <p>Loading articles...</p>}
        {!loading && articles.length === 0 && (
          <p>No articles to display. Select a filter above.</p>
        )}
        {!loading && articles.length > 0 && (
          <ul>
            {articles.map(a => (
              <li key={a.id}>
                <strong>{a.title}</strong> — {a.content?.substring(0, 60)}...
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default FilterArticles;
