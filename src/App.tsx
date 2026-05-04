import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AnimatedLayout } from './components/AnimatedLayout';

// Pages
import { BlogIndex } from './pages/BlogIndex';
import { BlogPost } from './pages/BlogPost';
import { Login } from './pages/Login';
import { Admin } from './pages/Admin';

const Home = () => (
  <div className="container">
    <h1>Welcome to the App</h1>
  </div>
);

// We extract the routes into a separate component so we can use `useLocation`
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    // AnimatePresence requires a key on the component it animates
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AnimatedLayout><Home /></AnimatedLayout>} />
        <Route path="/blog" element={<AnimatedLayout><BlogIndex /></AnimatedLayout>} />
        <Route path="/blog/:slug" element={<AnimatedLayout><BlogPost /></AnimatedLayout>} />
        <Route path="/login" element={<AnimatedLayout><Login /></AnimatedLayout>} />
        
        {/* Protected Routes Wrapper */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AnimatedLayout><Admin /></AnimatedLayout>} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <AnimatedRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}