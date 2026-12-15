import React, { useState } from 'react';
import { Mic, Send, Bot, User, Volume2, Sparkles, RefreshCw } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { useTranslation } from '../i18n/translations';
import { mockChatBotQnA } from '../mock/data';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
}

export const ChatbotPage: React.FC = () => {
  const { t } = useTranslation();
  const { language } = useAppStore();
  const [inputText, setInputText] = useState('');
  const [listening, setListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "bot",
      text: language === 'kn' 
        ? "ನಮಸ್ಕಾರ! ನಾನು ಅಗ್ರಿ-ವೈಸ್ ಎಐ ಸಹಾಯಕ. ನಿಮ್ಮ ಬೆಳೆಗಳು, ಹವಾಮಾನ ಅಥವಾ ಮಣ್ಣಿನ ಬಗ್ಗೆ ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ." 
        : language === 'hi' 
        ? "नमस्कार! मैं एग्रीवाइज़ एआई सहायक हूँ। अपनी फसलों, मौसम या मिट्टी के बारे में कोई भी प्रश्न पूछें।" 
        : "Hello! I am AgriWise AI assistant. Ask me anything about your crops, weather, or soil concerns.",
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const activeQuestions = mockChatBotQnA[language] || mockChatBotQnA.en;

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Math.random().toString(36).substring(2, 9),
      sender: "user",
      text,
      time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger AI mock answer matching suggestions
    setTimeout(() => {
      // Find matching question or fallback
      const matched = activeQuestions.find(
        (qna) => qna.q.toLowerCase().includes(text.toLowerCase()) || text.toLowerCase().includes(qna.q.toLowerCase())
      );

      const botText = matched 
        ? matched.a 
        : language === 'kn' 
        ? "ಕ್ಷಮಿಸಿ, ಆ ಮಾಹಿತಿಯು ನನ್ನ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಬದಲಿ ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರವನ್ನು ಸಂಪರ್ಕಿಸಿ."
        : language === 'hi'
        ? "क्षमा करें, यह जानकारी मेरे डेटाबेस में नहीं है। कृपया दूसरा प्रश्न पूछें या रायता संपर्क केंद्र से संपर्क करें।"
        : "I'm sorry, I don't have that specific data in my cache database. Try asking one of the suggested questions.";

      const botMsg: Message = {
        id: Math.random().toString(36).substring(2, 9),
        sender: "bot",
        text: botText,
        time: new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 1200);
  };

  const handleMicClick = () => {
    setListening(true);
    // Simulate speech detection
    setTimeout(() => {
      setListening(false);
      // Randomly pick a question for demo speech simulation
      const picked = activeQuestions[Math.floor(Math.random() * activeQuestions.length)];
      handleSendMessage(picked.q);
    }, 3000);
  };

  return (
    <div className="flex flex-col h-[78vh] justify-between py-2">
      
      {/* Header Info */}
      <div className="bg-white border border-slate-200 p-4 rounded-3xl shadow-sm flex items-center gap-3">
        <div className="p-2.5 bg-brand-500 rounded-2xl text-white">
          <Bot size={22} />
        </div>
        <div>
          <h2 className="font-outfit font-extrabold text-sm text-slate-800 leading-tight">{t('chat_title')}</h2>
          <span className="text-[10px] text-brand-500 font-bold uppercase tracking-wider flex items-center gap-1">
            <Sparkles size={10} />
            <span>Localized GPT Agent Online</span>
          </span>
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 overflow-y-auto my-4 space-y-3 px-1 scrollbar">
        {messages.map((msg) => {
          const isBot = msg.sender === 'bot';
          return (
            <div 
              key={msg.id}
              className={`flex items-start gap-2.5 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
            >
              {/* Sender Avatar */}
              <div className={`p-1.5 rounded-xl shrink-0 ${isBot ? 'bg-brand-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {isBot ? <Bot size={14} /> : <User size={14} />}
              </div>

              {/* Message Bubble */}
              <div className={`p-3.5 rounded-2xl text-xs font-semibold leading-relaxed border ${
                isBot 
                  ? 'bg-white text-slate-700 border-slate-200 rounded-tl-sm' 
                  : 'bg-brand-500 text-white border-brand-600 rounded-tr-sm'
              }`}>
                <p>{msg.text}</p>
                
                <div className={`flex items-center gap-1.5 mt-2 justify-between text-[8px] font-bold ${
                  isBot ? 'text-slate-400' : 'text-brand-100'
                }`}>
                  <span>{msg.time}</span>
                  {isBot && (
                    <button className="p-0.5 hover:bg-slate-100 rounded text-brand-500" aria-label="Listen Voice">
                      <Volume2 size={10} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input panel container */}
      <div className="space-y-3">
        {/* Judge Voice Simulation Panel */}
        <div className="bg-brand-50 border border-brand-100 p-3.5 rounded-2xl shadow-sm">
          <span className="text-[9px] text-brand-900 font-extrabold uppercase tracking-wider block mb-2 flex items-center gap-1">
            <Mic size={10} className="text-brand-500 animate-pulse" />
            <span>Judge Demo: Speak to AI Shortcuts</span>
          </span>
          <div className="flex flex-wrap gap-1.5">
            {activeQuestions.map((qna, idx) => (
              <button
                key={`voice-demo-${idx}`}
                onClick={() => {
                  setListening(true);
                  setInputText("Transcribing spoken audio...");
                  setTimeout(() => {
                    setListening(false);
                    handleSendMessage(qna.q);
                  }, 1200);
                }}
                className="px-2.5 py-1.5 bg-brand-500 hover:bg-brand-600 text-white text-[10px] font-bold rounded-lg transition-all duration-200"
              >
                🗣️ "{qna.q}"
              </button>
            ))}
          </div>
        </div>

        {/* Suggested Questions Bubble list */}
        <div className="space-y-1.5">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block px-1">
            {t('suggested_q')}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {activeQuestions.map((qna, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(qna.q)}
                className="px-3 py-2 bg-white border border-slate-200 text-[11px] font-semibold text-slate-600 rounded-xl hover:bg-slate-50 transition-all duration-200 text-left shadow-sm"
              >
                {qna.q}
              </button>
            ))}
          </div>
        </div>

        {/* Input box */}
        <div className="flex gap-2 items-center bg-white border border-slate-200 p-2 rounded-2xl shadow-sm">
          <button
            onClick={handleMicClick}
            className={`p-3 rounded-xl transition-all duration-300 shadow-sm shrink-0 flex items-center justify-center ${
              listening 
                ? 'bg-red-500 text-white animate-pulse' 
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
            aria-label="Voice input"
          >
            {listening ? <RefreshCw size={18} className="animate-spin" /> : <Mic size={18} />}
          </button>
          
          <input
            type="text"
            placeholder={listening ? t('voice_listening') : "Type a query..."}
            disabled={listening}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            className="flex-1 text-xs font-semibold px-2 focus:outline-none placeholder-slate-400 text-slate-700 bg-transparent disabled:opacity-50"
          />

          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() || listening}
            className="p-3 bg-brand-500 hover:bg-brand-600 disabled:bg-slate-100 disabled:text-slate-400 text-white rounded-xl transition-all duration-200 shrink-0 shadow-sm"
            aria-label="Send message"
          >
            <Send size={16} />
          </button>
        </div>
      </div>

    </div>
  );
};
