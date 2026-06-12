import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Q4 – Update Existing Article
// API: PUT /articles/:id
function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  // Prefill form with existing data
  useEffect(() => {
    axios.get(`http://localhost:5000/articles/${id}`)
      .then(res => {
        setTitle(res.data.title);
        setContent(res.data.content);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleUpdate = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/articles/${id}`, { title, content })
      .then(() => {
        alert('Article updated!');
        navigate(`/articles/${id}`);
      })
      .catch(err => console.error(err));
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Edit Article #{id}</h2>
      <form onSubmit={handleUpdate}>
        <div>
          <label>Title:</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Content:</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={5}
            required
          />
        </div>
        <button type="submit">Save Changes</button>
        {' '}
        <button type="button" onClick={() => navigate(`/articles/${id}`)}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditArticle;
