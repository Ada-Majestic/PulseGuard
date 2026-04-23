import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Mic, Globe, Cpu, User, Sparkles } from 'lucide-react';
import { PageTransition } from '../components/PageTransition';
import { ChatMessage } from '../types';
import { chatWithJessy } from '../services/geminiService';
import { cn } from '../lib/utils';

export function JessyPage() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { role: 'assistant', content: "Welcome to PulseGuard! I'm Jessy, your health concierge. How body? I can help you understand your blood pressure, suggest healthy African meals, or explain app features. How can I help you today?" }
  ]);
  const [input, setInput] = React.useState('');
  const [isTyping, setIsTyping] = React.useState(false);
  const [language, setLanguage] = React.useState('English');
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await chatWithJessy([...messages, userMessage]);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <PageTransition>
      <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col gap-6">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-card-bg/40 p-6 rounded-3xl border border-border-muted shadow-sm glass">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary flex items-center justify-center shadow-lg shadow-brand-primary/20">
                <img src="https://api.dicebear.com/7.x/bottts-neutral/svg?seed=jessy" alt="Jessy" className="w-8 h-8" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-status-success border-2 border-dark-bg rounded-full" />
            </div>
            <div>
              <h1 className="text-xl font-display font-black tracking-tighter text-white">JESSY AI</h1>
              <p className="text-[10px] uppercase font-bold text-[#94a3b8] tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-status-success animate-pulse" /> Online Assistant
              </p>
            </div>
          </div>
          
          <div className="flex gap-2">
            {['English', 'Pidgin', 'Igbo', 'Yoruba'].map(lang => (
              <button 
                key={lang}
                onClick={() => setLanguage(lang)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all",
                  language === lang ? 'bg-brand-primary text-white' : 'bg-dark-bg/50 text-[#94a3b8] hover:bg-white/5 border border-border-muted'
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div 
          ref={scrollRef}
          className="flex-grow overflow-y-auto pr-4 flex flex-col gap-6 custom-scrollbar scroll-smooth"
        >
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className={cn(
                  "flex items-start gap-3 max-w-[90%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "p-4 px-5 rounded-2xl text-[13px] leading-relaxed shadow-sm",
                  msg.role === 'assistant' 
                    ? "chat-bubble-ai" 
                    : "chat-bubble-user"
                )}>
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="flex items-center gap-3 text-xs text-[#94a3b8] font-mono italic"
            >
              <div className="voice-viz">
                <motion.div animate={{ height: [12, 24, 12] }} transition={{ duration: 1, repeat: Infinity }} className="bar" />
                <motion.div animate={{ height: [24, 38, 24] }} transition={{ duration: 1.2, repeat: Infinity }} className="bar" />
                <motion.div animate={{ height: [38, 28, 38] }} transition={{ duration: 1, repeat: Infinity }} className="bar" />
                <motion.div animate={{ height: [28, 14, 28] }} transition={{ duration: 1.5, repeat: Infinity }} className="bar" />
              </div>
              Jessy is processing...
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="bg-card-bg/80 p-3 rounded-2xl border border-border-muted flex items-center gap-3 shadow-2xl glass">
          <div className="flex-grow relative">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
              placeholder="Type your health inquiry..."
              className="w-full bg-transparent border-none py-3 px-4 text-sm text-white focus:outline-none resize-none placeholder:text-[#94a3b8]/50"
            />
          </div>
          
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="p-3 px-5 rounded-xl bg-brand-primary text-white hover:bg-brand-primary/80 disabled:opacity-50 transition-all shadow-xl font-bold flex items-center gap-2 text-sm"
          >
            <Send size={16} /> Send
          </button>
        </div>
        
        <div className="text-[10px] text-center text-[#94a3b8] uppercase tracking-widest font-bold">
          Powered by Gemini 3 Flash & PulseGuard Health-Tech
        </div>
      </div>
    </PageTransition>
  );
}
