import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Shield, MoreVertical, Phone, Video, AlertTriangle } from 'lucide-react';

const ChatInterface = ({ onLinkClick, isEmergency }) => {
    const [messages, setMessages] = useState(() => {
        if (isEmergency) {
            return [
                {
                    id: 1,
                    type: 'bot',
                    text: '⚠️ CRASH DETECTED! We have received your location signal. Are you safe?',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    isEmergency: true
                }
            ];
        }
        return [
            { id: 1, type: 'bot', text: 'Welcome to SafeGuard. How can I help you today?', time: '10:00 AM' }
        ];
    });
    const [isTyping, setIsTyping] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [showQuickReplies, setShowQuickReplies] = useState(isEmergency);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleQuickReply = (text) => {
        setShowQuickReplies(false);
        const userMsg = {
            id: Date.now(),
            type: 'user',
            text: text,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, userMsg]);
        setIsTyping(true);

        setTimeout(() => {
            const botMsg = {
                id: Date.now() + 1,
                type: 'bot',
                text: 'Glad you are safe. Please provide visual proof for instant claim approval.',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                hasLink: true
            };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1500);
    };

    const handleSendLocation = () => {
        // User sends location
        const userMsg = { id: 2, type: 'user', text: '📍 Shared Location: 123 Main St, Downtown', time: '10:01 AM', isLocation: true };
        setMessages(prev => [...prev, userMsg]);

        setIsTyping(true);

        // Bot response sequence
        setTimeout(() => {
            const botMsg1 = { id: 3, type: 'bot', text: '⚠️ Crash detected at 123 Main St. Are you safe?', time: '10:01 AM' };
            setMessages(prev => [...prev, botMsg1]);
            setShowQuickReplies(true); // Show quick replies for manual flow too
            setIsTyping(false);
        }, 1500);
    };

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;

        const newMessage = {
            id: Date.now(),
            type: 'user',
            text: inputValue,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, newMessage]);
        setInputValue('');
        setIsTyping(true);

        // Generic bot response to guide user back to flow
        setTimeout(() => {
            const botResponse = {
                id: Date.now() + 1,
                type: 'bot',
                text: "I'm here to help with your emergency. Please tap the 📍 icon to share your location so I can assist you immediately.",
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col h-full bg-[#0b141a]"
            style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0b141a' }}
        >
            {/* Header */}
            <div style={{
                padding: '10px 16px',
                background: isEmergency ? '#7f1d1d' : '#202c33', // Red background for emergency
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                zIndex: 10,
                transition: 'background 0.3s ease'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        background: isEmergency ? '#ef4444' : 'linear-gradient(135deg, #3b82f6, #10b981)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        {isEmergency ? <AlertTriangle size={20} color="white" /> : <Shield size={20} color="white" />}
                    </div>
                    <div>
                        <h3 style={{ color: '#e9edef', fontSize: '16px', fontWeight: 600 }}>
                            {isEmergency ? 'EMERGENCY RESPONSE' : 'SafeGuard Bot'}
                        </h3>
                        <p style={{ color: '#8696a0', fontSize: '12px' }}>
                            {isEmergency ? '● High Priority' : 'Online'}
                        </p>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '20px', color: '#aebac1' }}>
                    <Video size={20} />
                    <Phone size={20} />
                    <MoreVertical size={20} />
                </div>
            </div>

            {/* Chat Area */}
            <div style={{
                flex: 1,
                padding: '20px',
                overflowY: 'auto',
                backgroundImage: 'url("https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png")', // WhatsApp dark bg pattern
                backgroundSize: '400px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
            }}>
                {messages.map((msg) => (
                    <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{
                            alignSelf: msg.type === 'user' ? 'flex-end' : 'flex-start',
                            maxWidth: '80%',
                        }}
                    >
                        <div style={{
                            background: msg.type === 'user' ? '#005c4b' : (msg.isEmergency ? 'rgba(239, 68, 68, 0.2)' : '#202c33'),
                            color: '#e9edef',
                            padding: '8px 12px',
                            borderRadius: msg.type === 'user' ? '12px 0 12px 12px' : '0 12px 12px 12px',
                            boxShadow: '0 1px 2px rgba(0,0,0,0.3)',
                            position: 'relative',
                            border: msg.isEmergency ? '1px solid #ef4444' : 'none'
                        }}>
                            {msg.isLocation ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                    <div style={{
                                        width: '100%',
                                        height: '120px',
                                        borderRadius: '8px',
                                        overflow: 'hidden',
                                        position: 'relative'
                                    }}>
                                        <img
                                            src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=600&auto=format&fit=crop"
                                            alt="Location Map"
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                        <div style={{
                                            position: 'absolute',
                                            top: '50%',
                                            left: '50%',
                                            transform: 'translate(-50%, -50%)',
                                            color: '#ef4444'
                                        }}>
                                            <MapPin size={32} fill="#ef4444" color="white" />
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <MapPin size={16} color="#fca5a5" />
                                        {msg.text}
                                    </div>
                                </div>
                            ) : (
                                <p style={{ fontSize: '14.2px', lineHeight: '19px' }}>{msg.text}</p>
                            )}

                            {msg.hasLink && (
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={onLinkClick}
                                    style={{
                                        marginTop: '10px',
                                        width: '100%',
                                        background: 'rgba(59, 130, 246, 0.1)',
                                        border: '1px solid #3b82f6',
                                        borderRadius: '8px',
                                        padding: '10px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '10px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <div style={{
                                        width: '32px',
                                        height: '32px',
                                        background: '#3b82f6',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <Video size={16} color="white" />
                                    </div>
                                    <div style={{ textAlign: 'left' }}>
                                        <p style={{ fontSize: '12px', color: '#3b82f6', fontWeight: 600 }}>Zoho Lens</p>
                                        <p style={{ fontSize: '10px', color: '#8696a0' }}>Tap to start visual assessment</p>
                                    </div>
                                </motion.button>
                            )}

                            <span style={{
                                fontSize: '11px',
                                color: '#8696a0',
                                float: 'right',
                                marginLeft: '8px',
                                marginTop: '4px'
                            }}>
                                {msg.time}
                            </span>
                        </div>
                    </motion.div>
                ))}

                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        style={{
                            alignSelf: 'flex-start',
                            background: '#202c33',
                            padding: '8px 12px',
                            borderRadius: '0 12px 12px 12px'
                        }}
                    >
                        <p style={{ color: '#00a884', fontSize: '12px' }}>typing...</p>
                    </motion.div>
                )}

                {/* Quick Replies */}
                <AnimatePresence>
                    {showQuickReplies && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            style={{
                                display: 'flex',
                                gap: '8px',
                                padding: '0 10px',
                                flexWrap: 'wrap'
                            }}
                        >
                            <button
                                onClick={() => handleQuickReply("Yes, I'm safe")}
                                style={{
                                    background: '#202c33',
                                    border: '1px solid #00a884',
                                    color: '#00a884',
                                    padding: '8px 16px',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                            >
                                Yes, I'm safe
                            </button>
                            <button
                                onClick={() => handleQuickReply("Call Ambulance")}
                                style={{
                                    background: '#202c33',
                                    border: '1px solid #ef4444',
                                    color: '#ef4444',
                                    padding: '8px 16px',
                                    borderRadius: '20px',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                            >
                                Call Ambulance
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{
                padding: '10px 16px',
                background: '#202c33',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
            }}>
                <button
                    onClick={handleSendLocation}
                    disabled={messages.length > 1 && messages.some(m => m.isLocation)}
                    style={{
                        background: 'transparent',
                        color: '#8696a0',
                        padding: '8px',
                        cursor: 'pointer'
                    }}
                >
                    <MapPin />
                </button>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type a message"
                    style={{
                        flex: 1,
                        background: '#2a3942',
                        borderRadius: '8px',
                        padding: '9px 12px',
                        color: '#e9edef',
                        fontSize: '15px',
                        border: 'none',
                        outline: 'none'
                    }}
                />
                <button
                    onClick={handleSendMessage}
                    style={{
                        background: '#00a884',
                        color: 'white',
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                    }}
                >
                    <Send size={20} />
                </button>
            </div>
        </motion.div>
    );
};

export default ChatInterface;
