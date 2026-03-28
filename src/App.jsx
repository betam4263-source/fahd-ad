import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Main from './Main';

function App() {
  return (
    <div>
      <BrowserRouter>
          <Routes>
            <Route element={<Main/>} path='/'/>
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
