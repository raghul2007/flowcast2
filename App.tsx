import { WagmiProvider } from 'wagmi';
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { config } from './lib/wagmi';
import { Toaster } from 'react-hot-toast';
import { useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { StoryFeed } from './components/StoryFeed';
import { CreatorDashboard } from './components/CreatorDashboard';
import { AudioPlayerDrawer } from './components/AudioPlayerDrawer';

const queryClient = new QueryClient();

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="min-h-screen bg-background max-w-[430px] mx-auto relative pb-32 shadow-2xl overflow-x-hidden">
      {/* Header */}
      <header className="p-4 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur z-40 border-b border-slate-800/50">
        <h1 className="text-xl font-black tracking-tight text-white">Flow<span className="text-primary">Cast</span></h1>
      </header>

      {/* Pages */}
      <main className="p-4 fade-in">
        {activeTab === 'home' && <StoryFeed />}
        {activeTab === 'dashboard' && <CreatorDashboard />}
        {(activeTab === 'library' || activeTab === 'profile') && (
          <div className="flex items-center justify-center h-64 text-slate-500">
            Coming soon
          </div>
        )}
      </main>

      {/* Global Bottom Sheets & Nav */}
      <AudioPlayerDrawer />
      <BottomNav currentTab={activeTab} setTab={setActiveTab} />
    </div>
  );
}

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <AppContent />
        <Toaster position="top-center" toastOptions={{
          style: { background: '#1e293b', color: '#fff', borderRadius: '8px' }
        }}/>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
