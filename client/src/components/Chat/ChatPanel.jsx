import { useRef, useEffect } from 'react';
import MessageInput from './MessageInput';
import useChat from '../../hooks/useChat';
import useProximity from '../../hooks/useProximity';
import useSocket from '../../hooks/useSocket';

/**
 * ChatPanel Component
 * Main sidebar UI representing the proximity-driven communication hub.
 */
const ChatPanel = () => {
  const { connectedUserIds } = useProximity();
  const { messages, sendMessage, setTyping, typingUsers } = useChat(connectedUserIds);
  const { users } = useSocket();
  const scrollRef = useRef(null);

  // Auto-scroll to latest message on update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typingUsers]);

  const hasProximity = connectedUserIds.length > 0;

  return (
    <div className="flex flex-col h-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
      {/* Header */}
      <div className="flex items-center gap-3 p-5 bg-slate-800/40 border-b border-slate-800/60">
        <div className={`w-2 h-2 rounded-full ${hasProximity ? 'bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)] animate-pulse' : 'bg-slate-600'}`} />
        <h2 className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em]">Live Proximity</h2>
        {hasProximity && (
          <span className="ml-auto text-[9px] bg-amber-500/10 text-amber-500 font-bold px-2.5 py-1 rounded-full border border-amber-500/20 uppercase tracking-tighter">
            {connectedUserIds.length} Nearby
          </span>
        )}
      </div>

      {/* Message List */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-5 custom-scrollbar"
      >
        {!hasProximity && messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-30 px-8">
            <div className="w-12 h-12 mb-4 text-slate-500 border-2 border-slate-700 rounded-2xl flex items-center justify-center rotate-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Silent Void</p>
            <p className="text-[10px] mt-2 leading-relaxed">Enter proximity radius to establish a transmission.</p>
          </div>
        ) : (
          <>
            {messages.map((msg, i) => {
              const isLocal = msg.id === 'local' || msg.senderId === 'local';
              const senderNickname = isLocal ? 'You' : (users[msg.senderId]?.nickname || 'Explorer');
              const avatarUrl = `https://api.dicebear.com/7.x/bottts/svg?seed=${users[msg.senderId]?.nickname || msg.senderId}&size=32&backgroundColor=1e293b&radius=50`;

              return (
                <div 
                  key={`${msg.timestamp}-${i}`}
                  className={`flex gap-3 ${isLocal ? 'flex-row-reverse' : 'flex-row'} items-end animate-in fade-in slide-in-from-bottom-2 duration-300`}
                >
                  {/* Avatar Icon */}
                  <div className="w-8 h-8 rounded-xl bg-slate-800 border border-slate-700/50 flex-shrink-0 overflow-hidden shadow-sm">
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full" />
                  </div>

                  {/* Message Bubble */}
                  <div className={`flex flex-col ${isLocal ? 'items-end' : 'items-start'} max-w-[80%]`}>
                    <div 
                      className={`px-4 py-2.5 rounded-2xl text-sm font-medium leading-relaxed ${
                        isLocal 
                          ? 'bg-indigo-600 text-white rounded-br-none shadow-lg shadow-indigo-600/10' 
                          : 'bg-slate-800 text-slate-300 rounded-bl-none border border-slate-700/30'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <div className="flex items-center gap-2 mt-1 px-1">
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-tighter">
                        {senderNickname}
                      </span>
                      <span className="text-[8px] text-slate-600 font-mono">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            
            {/* Typing Indicator */}
            {Array.from(typingUsers).map(userId => (
              <div key={`typing-${userId}`} className="flex items-start gap-2 animate-in fade-in slide-in-from-left-2">
                <div className="w-6 h-6 rounded-lg bg-slate-800/50 border border-slate-700/20 overflow-hidden shrink-0">
                   <img 
                      src={`https://api.dicebear.com/7.x/bottts/svg?seed=${users[userId]?.nickname || userId}&size=24&backgroundColor=1e293b&radius=50`} 
                      alt="Typing..." 
                      className="w-full h-full"
                   />
                </div>
                <div className="bg-slate-800/30 px-3 py-1.5 rounded-xl flex items-center gap-2 border border-slate-700/10">
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1 h-1 bg-indigo-500 rounded-full animate-bounce" />
                  </div>
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">
                    {users[userId]?.nickname || 'Someone'}...
                  </span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Interaction Area */}
      <MessageInput 
        onSend={sendMessage} 
        onTyping={setTyping}
        isDisabled={!hasProximity} 
      />
      
      {!hasProximity && (
        <div className="absolute inset-0 bg-slate-950/20 backdrop-blur-[1px] pointer-events-none flex items-center justify-center">
            <span className="text-[9px] font-black text-slate-500 bg-slate-900 px-4 py-2 rounded-2xl border border-slate-800/80 shadow-2xl tracking-[0.2em]">OFFLINE</span>
        </div>
      )}
    </div>
  );
};

export default ChatPanel;
