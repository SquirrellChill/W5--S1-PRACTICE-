import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

// Q2 – View Article Details
// API: GET /articles/:id
function ArticleDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/articles/${id}`)
      .then(res => {
        setArticle(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!article) return <p>Article not found.</p>;

  return (
    <div>
      <h2>{article.title}</h2>
      <p>{article.content}</p>
      <p><strong>Journalist ID:</strong> {article.journalistId}</p>
      <p><strong>Category ID:</strong> {article.categoryId}</p>
      <Link to={`/articles/${id}/edit`}>
        <button>Edit</button>
      </Link>
      {' '}
      <Link to="/articles">
        <button>Back to list</button>
      </Link>
    </div>
  );
}

export default ArticleDetail;
