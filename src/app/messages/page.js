'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { formatTime } from '@/lib/data';
import { FiSend, FiMessageSquare } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function MessagesPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { getUserBookings, getBarberBookings, sendMessage, getMessages } = useBooking();
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    const bks = user.role === 'barber' ? getBarberBookings(user.id) : getUserBookings(user.id);
    const active = bks.filter((b) => b.status !== 'cancelled');
    setBookings(active);
    if (active.length > 0) setSelectedBooking(active[0]);
  }, [user, router]);

  useEffect(() => {
    if (selectedBooking) {
      setMessages(getMessages(selectedBooking.id));
    }
  }, [selectedBooking]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || !selectedBooking) return;
    sendMessage(selectedBooking.id, input);
    setInput('');
    setMessages(getMessages(selectedBooking.id));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-2xl font-bold text-white mb-6">Messages</h1>

          <div className="flex gap-6 h-[600px]">
            {/* Sidebar */}
            <div className="w-72 card overflow-hidden flex flex-col shrink-0">
              <div className="p-4 border-b border-dark-800">
                <div className="text-sm text-dark-400">{bookings.length} conversations</div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {bookings.length === 0 ? (
                  <div className="text-center py-8 text-dark-400 text-sm px-4">No active bookings to chat about</div>
                ) : (
                  bookings.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => { setSelectedBooking(b); setMessages(getMessages(b.id)); }}
                      className={`w-full text-left p-4 border-b border-dark-800 hover:bg-dark-800/50 transition-colors ${selectedBooking?.id === b.id ? 'bg-dark-800/80' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <img src={user.role === 'barber' ? b.userAvatar : b.barberAvatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                        <div className="min-w-0">
                          <div className="text-white text-sm font-medium truncate">
                            {user.role === 'barber' ? b.userName : b.barberName}
                          </div>
                          <div className="text-dark-400 text-xs truncate">{b.serviceName}</div>
                          <div className="text-dark-500 text-xs">{new Date(b.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Chat area */}
            <div className="flex-1 card flex flex-col overflow-hidden">
              {selectedBooking ? (
                <>
                  {/* Chat header */}
                  <div className="p-4 border-b border-dark-800 flex items-center gap-3">
                    <img src={user.role === 'barber' ? selectedBooking.userAvatar : selectedBooking.barberAvatar} alt="" className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <div className="text-white font-medium">
                        {user.role === 'barber' ? selectedBooking.userName : selectedBooking.barberName}
                      </div>
                      <div className="text-dark-400 text-xs">{selectedBooking.serviceName} · {new Date(selectedBooking.date).toLocaleDateString()}</div>
                    </div>
                    <div className="ml-auto">
                      <span className={`badge ${selectedBooking.status === 'pending' ? 'badge-pending' : selectedBooking.status === 'confirmed' ? 'badge-confirmed' : 'badge-completed'}`}>
                        {selectedBooking.status}
                      </span>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {messages.length === 0 ? (
                      <div className="text-center py-12 text-dark-400">
                        <FiMessageSquare className="text-4xl mx-auto mb-2" />
                        <p className="text-sm">No messages yet. Start the conversation!</p>
                      </div>
                    ) : (
                      messages.map((msg) => {
                        const isMe = msg.senderId === user.id;
                        return (
                          <div key={msg.id} className={`flex gap-3 ${isMe ? 'flex-row-reverse' : ''}`}>
                            <img src={msg.senderAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${msg.senderId}`} alt="" className="w-8 h-8 rounded-xl object-cover shrink-0" />
                            <div className={isMe ? 'chat-bubble-user' : 'chat-bubble-barber'}>
                              <p>{msg.message}</p>
                              <div className="text-xs opacity-50 mt-1">{new Date(msg.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                            </div>
                          </div>
                        );
                      })
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Input */}
                  <div className="p-3 border-t border-dark-800 flex gap-2">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      className="input flex-1 py-2.5"
                    />
                    <button onClick={handleSend} className="btn-primary px-4 py-2.5">
                      <FiSend />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-dark-400">
                  <div className="text-center">
                    <FiMessageSquare className="text-5xl mx-auto mb-3" />
                    <p>Select a conversation to start messaging</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
