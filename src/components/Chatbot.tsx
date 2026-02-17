import { useState, useRef, useEffect } from 'react';
import { X, Send, MessageCircle } from 'lucide-react';

const predefinedResponses = {
  greeting: [
    'Hello! Welcome to Evergreen Landscaping. How can we help you today?',
    'Hi there! Thanks for reaching out. What can we assist you with?',
  ],
  services: [
    'We offer a wide range of landscaping services including: Landscape Design, Garden Installation, Lawn Maintenance, Hardscaping, Tree Trimming, and Irrigation Systems. Which service interests you?',
    'Our main services are landscape design, installation, maintenance, and hardscaping. We handle both residential and commercial projects. Want to know more about any specific service?',
  ],
  pricing: [
    'Our pricing depends on the scope of your project. We provide free consultations and custom quotes based on your specific needs. Would you like to schedule a consultation?',
    'We offer competitive pricing for all our services. The best way to get an accurate quote is to schedule a free consultation with our team. Ready to get started?',
  ],
  schedule: [
    'To schedule a consultation or service, please fill out our contact form or call us directly. We typically respond within 24 hours.',
    'You can schedule a consultation by submitting our contact form below or calling us. We\'re available Monday through Saturday!',
  ],
  testimonials: [
    'We have over 1,500 satisfied customers with an average 4.9-star rating. Check out our gallery to see some of our completed projects!',
    'Our clients love our work! Visit our gallery section to see before and after photos of our transformations.',
  ],
  contact: [
    'You can reach us by phone, email, or through our contact form on this website. We\'re here to help!',
    'Contact us anytime! You can fill out the contact form below, call us, or email us directly.',
  ],
  default: [
    'That\'s a great question! Feel free to explore our website or contact us directly for more information.',
    'I\'m here to help! Could you clarify what you\'d like to know more about?',
    'Thanks for your interest! You can also reach out to our team directly for personalized assistance.',
  ],
};

function classifyMessage(message) {
  const lower = message.toLowerCase();

  if (
    lower.includes('service') ||
    lower.includes('what do you offer') ||
    lower.includes('offerings')
  ) {
    return 'services';
  }
  if (
    lower.includes('price') ||
    lower.includes('cost') ||
    lower.includes('how much') ||
    lower.includes('affordable')
  ) {
    return 'pricing';
  }
  if (
    lower.includes('schedule') ||
    lower.includes('appointment') ||
    lower.includes('book') ||
    lower.includes('when')
  ) {
    return 'schedule';
  }
  if (
    lower.includes('testimonial') ||
    lower.includes('review') ||
    lower.includes('rating') ||
    lower.includes('satisfied')
  ) {
    return 'testimonials';
  }
  if (
    lower.includes('contact') ||
    lower.includes('phone') ||
    lower.includes('email') ||
    lower.includes('reach')
  ) {
    return 'contact';
  }
  if (
    lower.includes('hi') ||
    lower.includes('hello') ||
    lower.includes('hey') ||
    lower.includes('greetings')
  ) {
    return 'greeting';
  }

  return 'default';
}

function getResponse(category) {
  const responses = predefinedResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Hello! Welcome to Evergreen Landscaping. How can we help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      const category = classifyMessage(input);
      const botResponse = getResponse(category);

      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsLoading(false);
    }, 500);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:shadow-xl z-40"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 bg-white rounded-xl shadow-2xl z-50 flex flex-col max-h-96">
          <div className="bg-green-600 text-white p-4 rounded-t-xl flex justify-between items-center">
            <h3 className="font-bold">Evergreen Landscaping</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-green-700 p-1 rounded transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-green-600 text-white rounded-br-none'
                      : 'bg-gray-100 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-900 px-4 py-2 rounded-lg rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="border-t p-4 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded-lg px-3 py-2 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
