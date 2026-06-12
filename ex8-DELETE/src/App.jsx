import { Routes, Route } from 'react-router-dom';
import EditArticle from './EditArticle.jsx';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/articles/:id/edit" element={<EditArticle />} />
      </Routes>
    </div>
  );
}

export default App;