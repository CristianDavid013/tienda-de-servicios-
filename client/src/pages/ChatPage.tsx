import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { Send, User } from 'lucide-react';
import { getMyChats, sendMessage, getChatById } from '../services/chatService';
import { useAuth } from '../context/AuthContext';

const ChatPage = () => {
    const [chats, setChats] = useState<any[]>([]);
    const [activeChat, setActiveChat] = useState<any>(null);
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<any[]>([]);
    const [searchParams] = useSearchParams();
    const { user } = useAuth();
    const chatContainerRef = useRef<HTMLDivElement>(null);

    // Initial load: fetch chats
    useEffect(() => {
        const fetchChats = async () => {
            try {
                const data = await getMyChats();
                setChats(data);

                // Check if directed to a specific chat
                const queryChatId = searchParams.get('chatId');
                if (queryChatId) {
                    const foundChat = data.find((c: any) => c._id === queryChatId);
                    if (foundChat) {
                        setActiveChat(foundChat);
                    } else {
                        // If not in list (new chat?), fetch it directly
                        try {
                            const specificChat = await getChatById(queryChatId);
                            setActiveChat(specificChat);
                            // Optionally add to list if not present
                            setChats(prev => {
                                if (!prev.find(c => c._id === specificChat._id)) {
                                    return [specificChat, ...prev];
                                }
                                return prev;
                            });
                        } catch (e) {
                            console.error("Error loading specific chat", e);
                        }
                    }
                } else if (data.length > 0 && !activeChat) {
                    setActiveChat(data[0]);
                }
            } catch (error) {
                console.error('Error fetching chats:', error);
            }
        };
        fetchChats();
    }, [searchParams]);

    // Load messages when active chat changes
    useEffect(() => {
        if (activeChat) {
            setMessages(activeChat.messages || []);
            // Poll for new messages (simple implementation)
            const interval = setInterval(async () => {
                try {
                    const updatedChat = await getChatById(activeChat._id);
                    setMessages(updatedChat.messages);
                } catch (error) {
                    console.error('Error polling chat:', error);
                }
            }, 3000); // Poll every 3 seconds

            return () => clearInterval(interval);
        }
    }, [activeChat]);

    // Scroll to bottom
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !activeChat) return;

        try {
            const updatedChat = await sendMessage(activeChat._id, newMessage);
            setMessages(updatedChat.messages);
            setNewMessage('');
            // Update chat list last message/timestamp if needed
        } catch (error) {
            console.error('Error sending message:', error);
        }
    };

    const getOtherParticipant = (chat: any) => {
        if (!chat || !chat.participants) return { nombre: 'Unknown' };
        return chat.participants.find((p: any) => p._id !== user?._id) || { nombre: 'Unknown' };
    };

    const baseURL = "http://localhost:5000";

    return (
        <Layout>
            <div className="flex h-[calc(100vh-140px)] bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
                {/* Sidebar */}
                <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
                    <div className="p-4 border-b border-gray-200 font-bold text-gray-700">Mensajes</div>
                    <div className="overflow-y-auto flex-1">
                        <ul>
                            {chats.map(chat => {
                                const other = getOtherParticipant(chat);
                                return (
                                    <li
                                        key={chat._id}
                                        className={`p-4 hover:bg-white cursor-pointer border-b border-gray-100 transition ${activeChat?._id === chat._id ? 'bg-white border-l-4 border-l-green-500 shadow-sm' : ''}`}
                                        onClick={() => setActiveChat(chat)}
                                    >
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden mr-3">
                                                {other.profileImage ? (
                                                    <img src={`${baseURL}${other.profileImage}`} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="text-gray-400 h-6 w-6" />
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="font-semibold text-sm truncate">{other.nombre}</div>
                                                <div className="text-xs text-gray-500 truncate">
                                                    {chat.messages && chat.messages.length > 0
                                                        ? chat.messages[chat.messages.length - 1].content
                                                        : 'Inbox vacía'}
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-white">
                    {activeChat ? (
                        <>
                            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-white shadow-sm z-10">
                                <div className="font-bold flex items-center">
                                    <div className="h-8 w-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold mr-2 overflow-hidden">
                                        {getOtherParticipant(activeChat).profileImage ? (
                                            <img src={`${baseURL}${getOtherParticipant(activeChat).profileImage}`} className="w-full h-full object-cover" />
                                        ) : (
                                            getOtherParticipant(activeChat).nombre.charAt(0)
                                        )}
                                    </div>
                                    {getOtherParticipant(activeChat).nombre}
                                </div>
                            </div>

                            <div ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto bg-gray-50 space-y-4">
                                {messages.map((msg: any, index: number) => (
                                    <div key={index} className={`flex ${msg.senderId === user?._id ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-xs md:max-w-md px-4 py-2 rounded-lg text-sm shadow-sm ${msg.senderId === user?._id
                                            ? 'bg-green-600 text-white rounded-br-none'
                                            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
                                            }`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="p-4 bg-white border-t border-gray-200">
                                <form onSubmit={handleSendMessage} className="flex gap-2">
                                    <input
                                        type="text"
                                        className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                                        placeholder="Escribe un mensaje..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="submit" className="p-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition shadow-md">
                                        <Send className="h-5 w-5" />
                                    </button>
                                </form>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-500 flex-col">
                            <MessageCircle className="h-16 w-16 mb-4 text-gray-300" />
                            <p>Selecciona un chat para comenzar a enviar mensajes</p>
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
};

// Start icon shim
import { MessageCircle } from 'lucide-react';

export default ChatPage;
