import React, { useState, useRef, useEffect } from 'react';
import { Send, MapPin, Coffee, Train, Languages, User, Bot, Loader2, Sparkles, Calendar } from 'lucide-react';
import { generateFanResponse } from '../services/gemini';

const FanAssistant = () => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Welcome to the FIFA 2026 Stadium Genie! I can help you with navigation, food, transport, or translations. What do you need?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text = input) => {
    if (!text.trim()) return;

    const userMessage = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateFanResponse(text);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Fan Assistant Error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Oops! I had a little trouble processing that. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    { icon: <MapPin size={20} />, label: 'Find Restroom', query: 'Where is the nearest bathroom?' },
    { icon: <Coffee size={20} />, label: 'Food Options', query: 'What food is nearby?' },
    { icon: <Train size={20} />, label: 'Transport Info', query: 'How do I get to the train?' },
    { icon: <Languages size={20} />, label: 'Translate', query: 'Translate "Where is my seat?" to Spanish.' },
  ];

  return (
    <div className="max-w-7xl w-full h-[calc(100vh-140px)] flex flex-col lg:flex-row gap-8 animate-fade-in">
      
      {/* Left Sidebar: Context & Actions */}
      <div className="w-full lg:w-[350px] flex flex-col gap-6 h-full overflow-y-auto pr-2 scrollbar-hide">
        
        {/* Header Hero */}
        <div className="clean-card p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
            <Sparkles className="text-primary" size={32} />
          </div>
          <h1 className="text-2xl font-bold mb-3 text-white">Stadium Genie</h1>
          <p className="text-muted text-sm leading-relaxed">Your personal AI concierge for FIFA 2026. Fast, multilingual, and always ready.</p>
          
          <div className="mt-8 flex items-center gap-2 bg-secondary px-4 py-2 rounded-2xl">
            <span className="indicator-live"></span>
            <span className="text-xs font-bold text-white tracking-wide uppercase">AI Active</span>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="flex-1">
          <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-4 ml-1">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, idx) => (
              <div 
                key={idx}
                className="interactive-card flex flex-col items-center text-center gap-3 p-5"
                onClick={() => !isLoading && handleSend(action.query)}
                style={{ opacity: isLoading ? 0.7 : 1 }}
              >
                <div className="p-3 bg-secondary rounded-2xl text-primary">
                  {action.icon}
                </div>
                <span className="font-semibold text-xs text-white">{action.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Match Info Widget */}
        <div className="clean-card p-6 mt-auto flex gap-4 items-center">
          <div className="p-4 bg-secondary rounded-2xl">
            <Calendar size={24} className="text-accent" />
          </div>
          <div>
            <h4 className="font-bold text-white">Final Match</h4>
            <p className="text-xs text-muted mt-1">July 19, 2026 • 20:00</p>
          </div>
        </div>
      </div>

      {/* Right Column: Chat Interface */}
      <div className="flex-1 clean-card flex flex-col h-full overflow-hidden">
        
        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-8">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-secondary text-white'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              <div className={`max-w-[85%] md:max-w-[75%] p-5 rounded-3xl ${
                msg.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-sm' 
                  : 'bg-secondary text-white rounded-tl-sm'
              }`}>
                <p className={`text-sm leading-relaxed ${msg.role === 'user' ? 'font-medium' : ''}`}>{msg.content}</p>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-4 animate-fade-in">
              <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="bg-secondary p-5 rounded-3xl rounded-tl-sm flex items-center gap-3">
                <Loader2 size={18} className="animate-spin text-muted" />
                <span className="text-sm text-muted">Genie is thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex gap-4"
          >
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about the match, food, or navigation..."
              className="input-field"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              className="btn btn-primary px-8"
              disabled={!input.trim() || isLoading}
            >
              <Send size={18} />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FanAssistant;
