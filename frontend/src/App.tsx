import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Faq } from './pages/Faq';
import { Professionals } from './pages/Professionals';

/**
 * Real paths, not hash routes: nginx serves index.html for unknown paths in
 * production (see frontend/nginx.conf), and Vite does the same in dev.
 */
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/professionals" element={<Professionals />} />
          {/* Anything else is the homepage rather than a dead end. */}
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
