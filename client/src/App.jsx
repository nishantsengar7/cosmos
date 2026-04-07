import React, { useEffect, useState } from 'react';
import socket from './services/socketService';
import GameCanvas from './components/Game/GameCanvas';
import ChatPanel from './components/Chat/ChatPanel';
import UsernameModal from './components/UI/UsernameModal';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [hasJoined, setHasJoined] = useState(false);

  useEffect(() => {
    // Connect to server on mount
    socket.connect();

    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.disconnect();
    };
  }, []);

  const handleJoin = (nickname) => {
    socket.emit('user:join', { nickname });
    setHasJoined(true);
  };

  return (
    <div className="flex flex-col h-screen w-screen bg-slate-900 text-slate-50 overflow-hidden font-sans">
      {!hasJoined && <UsernameModal onJoin={handleJoin} />}
      
      {/* Header */}
      <header className="h-14 border-b border-slate-700 bg-slate-800/80 backdrop-blur flex items-center justify-between px-6 shrink-0 z-10">
        <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          Virtual Cosmos
        </h1>
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${isConnected ? 'bg-emerald-500' : 'bg-rose-500'}`} />
          <span className="text-sm font-medium text-slate-300">
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex flex-1 overflow-hidden">
        
        {/* Game Container (PixiJS will mount here) */}
        <section className="flex-1 relative bg-slate-950 flex items-center justify-center p-2">
          <GameCanvas />
        </section>

        {/* Chat / Sidebar Controls Container */}
        <aside className="w-80 border-l border-slate-700 bg-slate-800 flex flex-col shrink-0 p-4 shadow-[-10px_0_30px_rgba(0,0,0,0.3)]">
          <ChatPanel />
        </aside>

      </main>
    </div>
  );
}

export default App;
