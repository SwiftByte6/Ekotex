'use client';

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Phone } from 'lucide-react';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({});
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [invalidAttempts, setInvalidAttempts] = useState(0);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      startConversation();
    }
  }, [isOpen]);

  const startConversation = () => {
    const initialMessage = {
      id: Date.now(),
      type: 'bot',
      text: "Hello! I'm Ekotex, Are you looking Water Softener? (Yes/No)",
      timestamp: new Date()
    };
    const helpMessage = {
      id: Date.now() + 1,
      type: 'bot',
      text: "💡 Type 'help' for assistance or 'reset' to start over at any time",
      timestamp: new Date()
    };
    setMessages([initialMessage, helpMessage]);
    setCurrentStep(1);
  };

  const resetChat = () => {
    setMessages([]);
    setCurrentStep(0);
    setUserData({});
    setInputValue('');
    setIsLoading(false);
    setInvalidAttempts(0);
  };

  const addMessage = (text, type = 'user') => {
    const newMessage = {
      id: Date.now(),
      type,
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userInput = inputValue.trim();
    addMessage(userInput, 'user');
    setInputValue('');
    setIsLoading(true);

    // Process the conversation flow
    await processConversation(userInput);
  };

  const processConversation = async (userInput) => {
    const lowerInput = userInput.toLowerCase().trim();

    // Global commands
    if (lowerInput === 'reset' || lowerInput === 'start over' || lowerInput === 'restart') {
      addMessage("Starting over...", 'bot');
      setTimeout(() => {
        resetChat();
        startConversation();
      }, 1000);
      return;
    }

    if (lowerInput === 'help') {
      addMessage("Here's how I can help you:", 'bot');
      addMessage("🏠 Property Types: Residential, Commercial, Agriculture, Industrial", 'bot');
      addMessage("🔢 Quick Options: Type 1, 2, 3, or 4 for property types", 'bot');
      addMessage("🔄 Reset: Type 'reset' to start over", 'bot');
      addMessage("❓ Help: Type 'help' anytime for assistance", 'bot');
      addMessage("Let's continue with your current question...", 'bot');
      return;
    }

    switch (currentStep) {
      case 1: // Initial question about water softener
        if (lowerInput === 'yes' || lowerInput === 'y') {
          addMessage("Great! Are You Afraid About Water Problem? (Yes/No)", 'bot');
          setCurrentStep(2);
        } else if (lowerInput === 'no' || lowerInput === 'n') {
          addMessage("Okay! Thanks for visiting.", 'bot');
          setTimeout(() => {
            resetChat();
            setIsOpen(false);
          }, 2000);
        } else {
          addMessage("Please answer with Yes or No", 'bot');
        }
        break;

      case 2: // Water problem question
        if (lowerInput === 'yes' || lowerInput === 'y') {
          addMessage("Please provide your Name:", 'bot');
          setCurrentStep(3);
        } else if (lowerInput === 'no' || lowerInput === 'n') {
          addMessage("Thank you for your time. Have a great day!", 'bot');
          setTimeout(() => {
            resetChat();
            setIsOpen(false);
          }, 2000);
        } else {
          addMessage("Please answer with Yes or No", 'bot');
        }
        break;

      case 3: // Name
        setUserData(prev => ({ ...prev, name: userInput }));
        addMessage("Please provide your Mobile Number:", 'bot');
        setCurrentStep(4);
        break;

      case 4: // Mobile
        setUserData(prev => ({ ...prev, mobile: userInput }));
        addMessage("Please provide your Location:", 'bot');
        setCurrentStep(5);
        break;

      case 5: // Location
        setUserData(prev => ({ ...prev, location: userInput }));
        addMessage("What type of property do you have? (Residential/Commercial/Agriculture/Industrial)", 'bot');
        setCurrentStep(6);
        break;

      case 6: // Property type
        const propertyType = userInput.toLowerCase().trim();
        
        // More flexible property type matching
        let matchedType = null;
        
        // Check for numeric shortcuts first
        if (propertyType === '1' || propertyType.includes('residential') || propertyType.includes('resident') || propertyType.startsWith('res')) {
          matchedType = 'Residential';
        } else if (propertyType === '2' || propertyType.includes('commercial') || propertyType.startsWith('com')) {
          matchedType = 'Commercial';
        } else if (propertyType === '3' || propertyType.includes('agriculture') || propertyType.includes('agricultural') || propertyType.startsWith('agri')) {
          matchedType = 'Agriculture';
        } else if (propertyType === '4' || propertyType.includes('industrial') || propertyType.startsWith('ind')) {
          matchedType = 'Industrial';
        }
        
        if (matchedType) {
          setUserData(prev => ({ ...prev, propertyType: matchedType }));
          
          if (matchedType === 'Residential' || matchedType === 'Commercial') {
            addMessage("Please provide Pipe Size:", 'bot');
            setCurrentStep(7);
          } else if (matchedType === 'Agriculture') {
            addMessage("Please provide Pipe Size:", 'bot');
            setCurrentStep(8);
          } else if (matchedType === 'Industrial') {
            addMessage("Please provide Company Details:", 'bot');
            setCurrentStep(9);
          }
        } else {
          const newInvalidAttempts = invalidAttempts + 1;
          setInvalidAttempts(newInvalidAttempts);
          
          if (newInvalidAttempts >= 3) {
            addMessage("I'm having trouble understanding your property type. Let me help you:", 'bot');
            addMessage("Please type one of these options exactly:", 'bot');
            addMessage("1️⃣ Residential", 'bot');
            addMessage("2️⃣ Commercial", 'bot');
            addMessage("3️⃣ Agriculture", 'bot');
            addMessage("4️⃣ Industrial", 'bot');
            addMessage("Or type 'reset' to start over", 'bot');
            setInvalidAttempts(0); // Reset counter after showing options
          } else {
            addMessage("Please choose from: Residential, Commercial, Agriculture, or Industrial", 'bot');
            addMessage("💡 Tip: You can type 'res' for Residential, 'com' for Commercial, 'agri' for Agriculture, or 'ind' for Industrial", 'bot');
          }
        }
        break;

      case 7: // Residential/Commercial - Pipe Size
        setUserData(prev => ({ ...prev, pipeSize: userInput }));
        addMessage("Please provide Tank Capacity:", 'bot');
        setCurrentStep(10);
        break;

      case 8: // Agriculture - Pipe Size
        setUserData(prev => ({ ...prev, pipeSize: userInput }));
        addMessage("Please provide Tank Capacity:", 'bot');
        setCurrentStep(11);
        break;

      case 9: // Industrial - Company Details
        setUserData(prev => ({ ...prev, companyDetails: userInput }));
        addMessage("Please provide Pipe Size:", 'bot');
        setCurrentStep(12);
        break;

      case 10: // Residential/Commercial - Tank Capacity
        setUserData(prev => ({ ...prev, tankCapacity: userInput }));
        addMessage("Please provide TDS value:", 'bot');
        setCurrentStep(13);
        break;

      case 11: // Agriculture - Tank Capacity
        setUserData(prev => ({ ...prev, tankCapacity: userInput }));
        addMessage("Please provide TDS value:", 'bot');
        setCurrentStep(14);
        break;

      case 12: // Industrial - Pipe Size
        setUserData(prev => ({ ...prev, pipeSize: userInput }));
        addMessage("Please provide Remarks:", 'bot');
        setCurrentStep(15);
        break;

      case 13: // Residential/Commercial - TDS
        setUserData(prev => ({ ...prev, tds: userInput }));
        addMessage("Please provide PPM value:", 'bot');
        setCurrentStep(16);
        break;

      case 14: // Agriculture - TDS
        setUserData(prev => ({ ...prev, tds: userInput }));
        addMessage("Please provide Hardness value:", 'bot');
        setCurrentStep(17);
        break;

      case 15: // Industrial - Remarks
        setUserData(prev => ({ ...prev, remarks: userInput }));
        addMessage("Please provide TDS value:", 'bot');
        setCurrentStep(18);
        break;

      case 16: // Residential/Commercial - PPM
        setUserData(prev => ({ ...prev, ppmOrHardness: userInput }));
        await sendToWhatsApp();
        break;

      case 17: // Agriculture - Hardness
        setUserData(prev => ({ ...prev, ppmOrHardness: userInput }));
        await sendToWhatsApp();
        break;

      case 18: // Industrial - TDS
        setUserData(prev => ({ ...prev, tds: userInput }));
        addMessage("Please provide Hardness value:", 'bot');
        setCurrentStep(19);
        break;

      case 19: // Industrial - Hardness
        setUserData(prev => ({ ...prev, ppmOrHardness: userInput }));
        await sendToWhatsApp();
        break;

      default:
        addMessage("Something went wrong. Please try again.", 'bot');
    }

    setIsLoading(false);
  };

  const sendToWhatsApp = async () => {
    try {
      const response = await fetch('/api/send-whatsapp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        addMessage("Thank you for the information. Your nearest branch will contact you in 24-48 hrs.", 'bot');
      } else {
        addMessage("Thank you for the information. We'll contact you soon!", 'bot');
      }
    } catch (error) {
      console.error('Error sending to WhatsApp:', error);
      addMessage("Thank you for the information. We'll contact you soon!", 'bot');
    }

    setTimeout(() => {
      resetChat();
      setIsOpen(false);
    }, 3000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110"
        aria-label="Open chat"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 z-40 w-80 h-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col">
          {/* Header */}
          <div className="bg-green-500 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <Phone size={16} className="text-green-500" />
              </div>
              <div>
                <h3 className="font-semibold">Ekotex Support</h3>
                <p className="text-xs text-green-100">Online</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-800 px-3 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                disabled={isLoading}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
