import React, { useState } from 'react';

/**
 * UsernameModal Component
 * Blocks the UI until a user enters a nickname to join the Cosmos.
 */
const UsernameModal = ({ onJoin }) => {
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nickname.trim()) {
      onJoin(nickname.trim());
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-500">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8 transform transition-all scale-100">
        <div className="text-center mb-8">
          <div className="relative w-24 h-24 mx-auto mb-6 group">
            <div className="absolute inset-0 bg-indigo-500 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative w-24 h-24 bg-slate-800 border-2 border-slate-700 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center transition-transform hover:scale-105 duration-300">
              {nickname.trim() ? (
                <img 
                  src={`https://api.dicebear.com/7.x/bottts/svg?seed=${nickname.trim()}`} 
                  alt="Avatar Preview"
                  className="w-20 h-20 animate-in zoom-in-50 duration-300"
                />
              ) : (
                <svg className="w-10 h-10 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              )}
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Identity Request</h1>
          <p className="text-slate-400 text-xs uppercase tracking-widest font-medium opacity-60">Initialize your cosmic explorer</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="nickname" className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">
              Your Explorer Name
            </label>
            <input
              autoFocus
              id="nickname"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="e.g. StarLord"
              maxLength={12}
              className="w-full bg-slate-800 border border-slate-700 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-lg font-medium"
            />
          </div>

          <button
            type="submit"
            disabled={!nickname.trim()}
            className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50"
          >
            Enter the Cosmos
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] text-slate-600 uppercase tracking-[0.2em] font-mono">
          Real-Time Multi-User Environment v1.0.0
        </p>
      </div>
    </div>
  );
};

export default UsernameModal;
