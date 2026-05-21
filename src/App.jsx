import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import {
  hospitalItems,
  navigationItems,
  reminderItems,
} from './data/appData';
import ChatPage from './pages/ChatPage';
import HospitalsPage from './pages/HospitalsPage';
import InfoPage from './pages/InfoPage';
import LandingPage from './pages/LandingPage';
import MedicalHistoryPage from './pages/MedicalHistoryPage';
import ProfilePage from './pages/ProfilePage';
import RemindersPage from './pages/RemindersPage';
import ServicesPage from './pages/ServicesPage';
import SignInPage from './pages/SignInPage';

function App() {
  const [activePage, setActivePage] = useState('home');
  const [pendingChatQuery, setPendingChatQuery] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const stored = window.localStorage.getItem('medibot-user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const isLoggedIn = Boolean(user && window.localStorage.getItem('medibot-token'));
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    let storedTheme = null;

    try {
      storedTheme = window.localStorage.getItem('medibot-theme');
    } catch {
      storedTheme = null;
    }

    if (storedTheme) {
      return storedTheme === 'dark';
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);

    try {
      window.localStorage.setItem('medibot-theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage write failures in restricted environments.
    }
  }, [darkMode]);

  useEffect(() => {
    if (!isSidebarOpen) {
      return undefined;
    }

    if (window.matchMedia('(min-width: 768px)').matches) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSidebarOpen]);

  const currentPage =
    navigationItems.find((item) => item.id === activePage) ?? navigationItems[0];

  const handleAuthSuccess = () => {
    try {
      const stored = window.localStorage.getItem('medibot-user');
      setUser(stored ? JSON.parse(stored) : null);
    } catch {
      setUser(null);
    }
    setActivePage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('home');
  };

  const handleNavigate = (page, chatQuery = null) => {
    if (page === 'profile' && !isLoggedIn) {
      setActivePage('signin');
      setIsSidebarOpen(false);
      return;
    }

    if (page === 'chat') {
      setPendingChatQuery(chatQuery);
    }

    setActivePage(page);
    setIsSidebarOpen(false);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const renderPage = () => {
    if (activePage === 'home') {
      return <LandingPage onStartChat={() => handleNavigate('chat')} />;
    }

    if (activePage === 'signin') {
      return <SignInPage onAuthSuccess={handleAuthSuccess} />;
    }

    if (activePage === 'chat') {
      return <ChatPage initialQuery={pendingChatQuery} />;
    }

    if (activePage === 'services') {
      return <ServicesPage onStartChat={(query) => handleNavigate('chat', query)} onViewMedicalHistory={(bodyPart) => handleNavigate('medical-history')} />;
    }

    if (activePage === 'medical-history') {
      return <MedicalHistoryPage onAskChat={(query) => handleNavigate('chat', query)} />;
    }

    if (activePage === 'hospitals') {
      return <HospitalsPage onStartChat={() => handleNavigate('chat')} />;
    }

    if (activePage === 'reminders') {
      return <RemindersPage onStartChat={() => handleNavigate('chat')} />;
    }

    if (activePage === 'profile') {
      return <ProfilePage user={user} onLogout={handleLogout} />;
    }

    return <LandingPage onStartChat={() => handleNavigate('chat')} />;
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-100 text-slate-900 transition-colors duration-500 dark:bg-[#07111f] dark:text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.2),transparent_28%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.14),transparent_22%),linear-gradient(to_bottom,rgba(255,255,255,0.65),rgba(248,250,252,0.65))] dark:bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.16),transparent_25%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_22%),linear-gradient(to_bottom,rgba(3,7,18,0.22),rgba(3,7,18,0.62))]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_88%)] dark:opacity-30" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky-300/35 blur-3xl dark:bg-sky-500/10" />
      <div className="pointer-events-none absolute right-0 top-48 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl dark:bg-emerald-500/10" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1720px]">
        <Sidebar
          items={navigationItems}
          activePage={activePage}
          isOpen={isSidebarOpen}
          onClose={closeSidebar}
          onNavigate={handleNavigate}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar
            currentLabel={currentPage.label}
            darkMode={darkMode}
            isLoggedIn={isLoggedIn}
            userName={user?.name}
            onSignIn={() => handleNavigate('signin')}
            onToggleDarkMode={() => setDarkMode((current) => !current)}
            onToggleSidebar={() => setIsSidebarOpen(true)}
          />

          <main className="flex-1 px-4 pb-6 sm:px-6 sm:pb-8 lg:px-8 lg:pb-10">
            <div className="mx-auto w-full max-w-[1380px]">{renderPage()}</div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
