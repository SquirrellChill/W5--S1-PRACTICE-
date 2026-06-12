import { Routes, Route, Link } from 'react-router-dom';
import ArticleList from './ArticleList.jsx';
import ArticleDetail from './ArticleDetail.jsx';
import AddArticle from './AddArticle.jsx';
import EditArticle from './EditArticle.jsx';
import FilterArticles from './FilterArticles.jsx';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '16px' }}>
      <nav style={{ marginBottom: '24px', display: 'flex', gap: '12px' }}>
        <Link to="/articles">Articles</Link>
        <Link to="/articles/new">Add Article</Link>
        <Link to="/filter">Filter Articles</Link>
      </nav>

      <Routes>
        {/* Exercise 9 */}
        <Route path="/articles" element={<ArticleList />} />           {/* Q1 */}
        <Route path="/articles/new" element={<AddArticle />} />        {/* Q3 */}
        <Route path="/articles/:id" element={<ArticleDetail />} />     {/* Q2 */}
        <Route path="/articles/:id/edit" element={<EditArticle />} />  {/* Q4 */}

        {/* Exercise 10 */}
        <Route path="/filter" element={<FilterArticles />} />

        {/* Default redirect */}
        <Route path="*" element={<ArticleList />} />
      </Routes>
    </div>
  );
}

export default App;
