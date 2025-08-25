import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { Features } from './components/home/Features';
import { FeaturedSpaces } from './components/home/FeaturedSpaces';
import { SearchFilters } from './components/spaces/SearchFilters';
import { SpaceCard } from './components/spaces/SpaceCard';
import { AuthModal } from './components/auth/AuthModal';
import { UserDashboard } from './components/dashboard/UserDashboard';
import { AdminDashboard } from './components/dashboard/AdminDashboard';
import { useSpaces } from './hooks/useSpaces';
import { SearchFilters as ISearchFilters } from './types';

type ViewMode = 'home' | 'browse' | 'dashboard';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const { spaces, loading: spacesLoading, fetchSpaces } = useSpaces();
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [searchFilters, setSearchFilters] = useState<ISearchFilters>({});

  const handleSearch = () => {
    fetchSpaces(searchFilters);
    setCurrentView('browse');
  };

  const handleSpaceClick = (spaceId: string) => {
    console.log('Space clicked:', spaceId);
    // In a real app, navigate to space details page
  };

  const handleGetStarted = () => {
    if (user) {
      setCurrentView('browse');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleDashboardAccess = () => {
    if (user) {
      setCurrentView('dashboard');
    } else {
      setIsAuthModalOpen(true);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading SpaceBook...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onAuthClick={() => setIsAuthModalOpen(true)} />
      
      <main>
        {currentView === 'home' && (
          <>
            <Hero onGetStarted={handleGetStarted} />
            <Features />
            <FeaturedSpaces
              onSpaceClick={handleSpaceClick}
              onViewAll={() => setCurrentView('browse')}
            />
          </>
        )}

        {currentView === 'browse' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Perfect Workspace</h1>
              <p className="text-gray-600">
                Discover premium office spaces tailored to your needs
              </p>
            </div>

            <div className="mb-8">
              <SearchFilters
                filters={searchFilters}
                onFiltersChange={setSearchFilters}
                onSearch={handleSearch}
              />
            </div>

            {spacesLoading ? (
              <div className="text-center py-16">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Searching for spaces...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {spaces.map((space) => (
                  <SpaceCard
                    key={space.id}
                    space={space}
                    onClick={() => handleSpaceClick(space.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {currentView === 'dashboard' && user && (
          <>
            {user.role === 'admin' || user.role === 'super_admin' ? (
              <AdminDashboard />
            ) : (
              <UserDashboard />
            )}
          </>
        )}
      </main>

      <Footer />

      {/* Navigation */}
      {user && (
        <div className="fixed bottom-4 right-4 z-40">
          <div className="bg-white rounded-full shadow-lg p-2 border border-gray-200">
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentView('home')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentView === 'home'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentView('browse')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentView === 'browse'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Browse
              </button>
              <button
                onClick={handleDashboardAccess}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  currentView === 'dashboard'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
        }}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;