import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Sparkles, Mic } from 'lucide-react';
import { aiService } from '../../services/api';
import useUIStore from '../../store/uiStore';
import { QUICK_AI_SUGGESTIONS } from '../../constants';

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} gap-3 mb-4`}
    >
      {!isUser && (
        <div className="w-8 h-8 rounded-sm bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-sm flex-shrink-0 mt-1">
          𓂀
        </div>
      )}
      <div className={`max-w-[80%] px-4 py-3 rounded-sm text-sm leading-relaxed ${
        isUser
          ? 'bg-gold-500/15 border border-gold-500/30 text-white/90'
          : 'bg-teal-500/10 border border-teal-500/20 text-white/80'
      }`}>
        {msg.content}
      </div>
    </motion.div>
  );
}

export default function AIAssistant() {
  const { aiChatOpen, closeAIChat, toggleAIChat } = useUIStore();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text = input.trim()) => {
    if (!text || loading) return;
    setInput('');
    const newMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, newMsg]);
    setLoading(true);
    try {
      const history = [...messages, newMsg].map((m) => ({ role: m.role, content: m.content }));
      const { data } = await aiService.chat(history);
      setMessages((prev) => [...prev, { role: 'assistant', content: data.content }]);
    } catch (err) {
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: 'The sands of time obscure my connection. Please try again in a moment, Seeker.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: 'spring' }}
        onClick={toggleAIChat}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-sm bg-teal-500/20 border border-teal-500/40 flex items-center justify-center text-teal-400 hover:bg-teal-500/30 transition-all shadow-teal glow-pulse"
        title="Ask Anubis-Thoth"
      >
        <span className="text-2xl">𓂀</span>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {aiChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 z-50 w-full sm:w-[400px] h-[540px] flex flex-col glass-dark rounded-sm border border-teal-500/20 shadow-teal overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-teal-500/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-sm bg-teal-500/15 border border-teal-500/30 flex items-center justify-center">
                <span className="text-xl">𓂀</span>
              </div>
              <div className="flex-1">
                <p className="font-heading text-sm text-teal-300">Anubis-Thoth</p>
                <p className="text-xs text-white/30">Digital Guide of Egypt</p>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs text-teal-400/60">Online</span>
              </div>
              <button onClick={closeAIChat} className="ml-2 text-white/30 hover:text-white/60 transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
              {messages.length === 0 && (
                <div className="text-center py-8">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-4xl mb-4"
                  >𓂀</motion.div>
                  <p className="text-teal-300/70 font-heading text-sm mb-2">Greetings, Seeker</p>
                  <p className="text-white/30 text-xs leading-relaxed mb-6">
                    I am Anubis-Thoth, guardian of ancient knowledge. What mysteries of Egypt shall we explore?
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {QUICK_AI_SUGGESTIONS.map((s) => (
                      <button key={s} onClick={() => sendMessage(s)}
                        className="px-3 py-1.5 rounded-sm text-xs border border-teal-500/20 text-teal-400/70 hover:bg-teal-500/10 hover:text-teal-300 transition-all font-body">
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {messages.map((msg, i) => <Message key={i} msg={msg} />)}
              {loading && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-sm bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-sm">𓂀</div>
                  <div className="flex gap-1.5 px-4 py-3 bg-teal-500/10 border border-teal-500/20 rounded-sm">
                    {[0,1,2].map((i) => (
                      <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-teal-400"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-teal-500/10">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask about ancient Egypt..."
                  className="flex-1 px-3 py-2.5 text-sm bg-white/4 border border-teal-500/20 rounded-sm text-white/80 placeholder-white/25 outline-none focus:border-teal-500/50 transition-colors"
                />
                <button onClick={() => sendMessage()}
                  disabled={!input.trim() || loading}
                  className="p-2.5 rounded-sm bg-teal-500/20 border border-teal-500/30 text-teal-400 hover:bg-teal-500/30 disabled:opacity-30 transition-all">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
