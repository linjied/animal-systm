
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { supabase } from './supabase';
import Home from './views/Home';
import PetDetail from './views/PetDetail';
import ApplyForm from './views/ApplyForm';
import Profile from './views/Profile';
import Messages from './views/Messages';
import Likes from './views/Likes';
import MyApplications from './views/MyApplications';
import SuccessPage from './views/SuccessPage';
import Login from './views/Login';
import Register from './views/Register';
import Landing from './views/Landing';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) return null;

  const isLoggedIn = !!session;

  const hideNavPaths = ['/login', '/register', '/apply', '/landing', '/success'];
  const shouldShowNav = !hideNavPaths.some(path => location.pathname.startsWith(path));

  return (
    <div className="flex justify-center bg-gray-200">
      <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-[480px] bg-background-light dark:bg-background-dark shadow-2xl">
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/pet/:id" element={<PetDetail />} />
            <Route path="/apply/:id" element={<ApplyForm />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/likes" element={<Likes />} />
            <Route path="/my-applications" element={<MyApplications />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/profile" element={<Profile onLogout={async () => {
              await supabase.auth.signOut();
              navigate('/landing');
            }} />} />
            <Route path="/login" element={<Login onLogin={() => {
              navigate('/');
            }} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        {shouldShowNav && <BottomNav />}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
