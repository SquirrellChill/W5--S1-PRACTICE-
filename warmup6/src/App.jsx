import { Routes, Route } from 'react-router-dom'; 
import ArticleDetail from './ArticleDetail.jsx'; 

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/articles/:id" element={<ArticleDetail />} />
      </Routes>
    </div>
  );
}

export default App;