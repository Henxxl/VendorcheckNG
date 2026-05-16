import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Navbar from './components/layout/Navbar';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import VendorDetailPage from './pages/VendorDetailPage';
import RegisterPage from './pages/RegisterPage';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="text-6xl font-display font-black text-primary-100 mb-4">404</div>
      <h2 className="font-display font-bold text-xl text-gray-700 mb-2">Page not found</h2>
      <p className="text-gray-400 text-sm mb-6">This page doesn't exist or was moved.</p>
      <a href="/" className="btn-primary">Go home</a>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/"           element={<HomePage />} />
              <Route path="/search"     element={<SearchPage />} />
              <Route path="/vendor/:id" element={<VendorDetailPage />} />
              <Route path="/register"   element={<RegisterPage />} />
              <Route path="*"           element={<NotFound />} />
            </Routes>
          </main>
          <footer className="bg-gray-900 text-gray-400 text-center text-xs py-5">
            <span className="text-white font-semibold">VendorCheck</span> · Trust before you transfer ·{' '}
            Built for Squad Hackathon 3.0 · Nigeria 2026
          </footer>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
