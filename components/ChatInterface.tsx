
import React, { useState, useRef, useEffect } from 'react';
import { Identity, Message } from '../types';

interface ChatInterfaceProps {
  identity: Identity;
  onSendMessage: (text: string) => void;
  isGenerating: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ identity, onSendMessage, isGenerating }) => {
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [identity.messages, isGenerating]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isGenerating) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-transparent relative overflow-hidden">
      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-6 pt-20 pb-40 space-y-6 scroll-hide"
      >
        <div className="max-w-3xl mx-auto space-y-8">
          {identity.messages.length === 0 && !isGenerating && (
            <div className="text-center py-20 space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-400">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 20.25c4.97 0 9-3.694 9-8.25s-4.03-8.25-9-8.25S3 7.444 3 12c0 2.104.859 4.023 2.273 5.48.432.447.74 1.04.586 1.641a4.483 4.483 0 01-.923 1.785 0.5 0.5 0 00.412.874 5.908 5.908 0 002.733-1.003 2.207 2.207 0 011.552-.352c.476.044.962.067 1.453.067z" />
                </svg>
              </div>
              <p className="text-gray-400 font-medium">I'm waiting for your first thought...</p>
            </div>
          )}

          {identity.messages.map((msg, idx) => (
            <div 
              key={idx} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2`}
            >
              <div 
                className={`max-w-[85%] p-5 rounded-[28px] text-lg leading-relaxed shadow-sm transition-all hover:shadow-md ${
                  msg.role === 'user' 
                    ? 'bg-black text-white rounded-tr-none' 
                    : 'glass text-gray-800 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isGenerating && (
            <div className="flex justify-start animate-in fade-in slide-in-from-bottom-2">
              <div className="glass p-5 rounded-[28px] rounded-tl-none shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Input Field */}
      <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
          <form 
            onSubmit={handleSubmit}
            className="glass p-2 rounded-full flex items-center shadow-2xl focus-within:ring-2 focus-within:ring-blue-500/20 transition-all"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Speak your mind..."
              disabled={isGenerating}
              className="flex-1 bg-transparent px-6 py-3 text-lg text-gray-800 focus:outline-none placeholder-gray-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || isGenerating}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                input.trim() && !isGenerating 
                  ? 'bg-black text-white hover:scale-105 active:scale-95' 
                  : 'bg-gray-100 text-gray-300 cursor-not-allowed'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
              </svg>
            </button>
          </form>
          <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-[0.2em] font-medium">Your private space to think out loud</p>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
