import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Results from './pages/Results';
import History from './pages/History';

 const App = () => {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold text-blue-600">AI Captions</Link>
          <div className="space-x-4">
            <Link to="/" className="hover:text-blue-600 font-medium">Create</Link>
            <Link to="/history" className="hover:text-blue-600 font-medium">History</Link>
          </div>
        </nav>
        <main className="p-6 max-w-5xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/results" element={<Results />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App