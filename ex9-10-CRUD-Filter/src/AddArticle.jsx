import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Q3 – Add New Article
// API: POST /articles
// Fields: title, content, journalistId, categoryId
function AddArticle() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    journalistId: '',
    categoryId: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const articleData = {
      ...formData,
      journalistId: Number(formData.journalistId),
      categoryId: Number(formData.categoryId),
    };

    axios.post('http://localhost:5000/articles', articleData)
      .then(res => {
        alert('Article created!');
        navigate(`/articles/${res.data.id}`);
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Add New Article</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Content:</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>
        <div>
          <label>Journalist ID:</label>
          <input
            name="journalistId"
            type="number"
            value={formData.journalistId}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Category ID:</label>
          <input
            name="categoryId"
            type="number"
            value={formData.categoryId}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Create Article</button>
      </form>
    </div>
  );
}

export default AddArticle;
