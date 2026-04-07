import { useState, useRef } from 'react';

const MessageInput = ({ onSend, onTyping, isDisabled = false }) => {
  const [text, setText] = useState('');
  const typingTimerRef = useRef(null);

  const handleSend = () => {
    if (text.trim() && !isDisabled) {
      onSend(text);
      setText('');
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      onTyping(false);
    }
  };

  const handleInputChange = (e) => {
    const val = e.target.value;
    setText(val);
    
    if (isDisabled) return;

    // Typing Logic
    onTyping(true);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    
    typingTimerRef.current = setTimeout(() => {
      onTyping(false);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-3 p-6 bg-slate-900 border-t border-slate-800/80 mt-auto">
      <input
        type="text"
        value={text}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        disabled={isDisabled}
        placeholder={isDisabled ? "Move closer to interact..." : "Type a space-transmission..."}
        className="flex-1 bg-slate-800/50 border border-slate-700/50 rounded-2xl px-5 py-3 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:opacity-50 transition-all font-medium"
      />
      <button
        onClick={handleSend}
        disabled={isDisabled || !text.trim()}
        className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white p-3 rounded-2xl transition-all shadow-lg shadow-indigo-600/20 active:scale-95 disabled:opacity-50"
      >
        <svg className="w-5 h-5 translate-x-0.5 -translate-y-0.5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </div>
  );
};

export default MessageInput;
