import React from 'react';
import { FlaskConical, RotateCcw, TreePine } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AuthScreen } from './components/auth/AuthScreen';
import { Navbar } from './components/layout/Navbar';
import { FamilyDashboard } from './components/dashboard/FamilyDashboard';
import { MyWishlistView } from './components/wishlist/MyWishlistView';
import { OtherWishlistView } from './components/wishlist/OtherWishlistView';
import { ShoppingListView } from './components/shopping/ShoppingListView';
import { ProfileModal } from './components/profile/ProfileModal';
import { ToastContainer } from './components/ui/ToastContainer';
import { resetLocalSimulationDb } from './services/wishlistService';

const SimulationBanner: React.FC = () => {
  const { isLiveMode, logout } = useApp();
  if (isLiveMode) return null;

  const handleReset = async () => {
    resetLocalSimulationDb();
    await logout();
    window.location.reload();
  };

  return (
    <div className="bg-gold-soft border-b border-gold/35 text-charcoal text-xs px-3 py-2">
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <FlaskConical className="w-3.5 h-3.5 text-pine shrink-0" />
          <span>Mode simulation · Famille Bultel (données locales de test)</span>
        </span>
        <button
          type="button"
          onClick={() => void handleReset()}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/80 hover:bg-white border border-gold/40 text-pine font-medium transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Réinitialiser</span>
        </button>
      </div>
    </div>
  );
};

const AppShell: React.FC = () => {
  const { isLoadingAuth, currentCouple, view } = useApp();

  if (isLoadingAuth) {
    return (
      <div className="min-h-screen bg-alabaster flex flex-col items-center justify-center gap-3">
        <div className="w-12 h-12 rounded-2xl bg-pine text-alabaster flex items-center justify-center animate-pulse">
          <TreePine className="w-6 h-6" />
        </div>
        <p className="font-serif text-base text-pine">Préparation de votre espace...</p>
      </div>
    );
  }

  if (!currentCouple) {
    return (
      <div className="min-h-screen bg-alabaster flex flex-col">
        <SimulationBanner />
        <div className="flex-1">
          <AuthScreen />
        </div>
        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-alabaster flex flex-col">
      <SimulationBanner />
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-28 md:pb-24">
        {view.type === 'dashboard' && <FamilyDashboard />}
        {view.type === 'my-wishlist' && <MyWishlistView />}
        {view.type === 'couple-wishlist' && (
          <OtherWishlistView targetCoupleId={view.coupleId} />
        )}
        {view.type === 'shopping-list' && <ShoppingListView />}
      </main>

      <ProfileModal />
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
};

export default App;
