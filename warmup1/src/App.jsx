import axios from 'axios';

function App() {

  // Log current version of axios
  console.log('Axxios version:', axios.VERSION);

  // Access default baseURL
  console.log('Default baseURL:', axios.default.baseURL);

  return <h1>Axios is ready!</h1>;
}

export default App;