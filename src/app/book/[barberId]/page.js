'use client';
import { useState, useEffect, useRef } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { StarDisplay } from '@/components/StarRating';
import { useAuth } from '@/context/AuthContext';
import { useBooking } from '@/context/BookingContext';
import { formatPrice, formatTime, generateTimeSlots } from '@/lib/data';
import { FiCalendar, FiClock, FiMessageSquare, FiCheck, FiSend, FiChevronLeft, FiChevronRight, FiInfo } from 'react-icons/fi';
import toast from 'react-hot-toast';

const STEPS = ['Service', 'Date & Time', 'Negotiate', 'Confirm'];

export default function BookingPage() {
  const { barberId } = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user } = useAuth();
  const { createBooking } = useBooking();
  const [barber, setBarber] = useState(null);
  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [finalPrice, setFinalPrice] = useState(0);
  const [notes, setNotes] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [negotiatedPrice, setNegotiatedPrice] = useState(null);
  const [priceOfferInput, setPriceOfferInput] = useState('');
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const found = barbers.find((b) => b.id === barberId);
    setBarber(found || null);

    // Pre-select service from URL
    const sid = searchParams.get('service');
    if (sid && found) {
      const svc = found.services?.find((s) => s.id === sid);
      if (svc) { setSelectedService(svc); setFinalPrice(svc.price); setStep(1); }
    }
  }, [barberId, user, router, searchParams]);

  useEffect(() => {
    if (selectedDate && barber) {
      const dayName = new Date(selectedDate).toLocaleDateString('en', { weekday: 'long' }).toLowerCase();
      const avail = barber.availability?.[dayName];
      if (avail?.available) {
        const bookings = JSON.parse(localStorage.getItem('barbershop_bookings') || '[]');
        const bookedTimes = bookings
          .filter((b) => b.barberId === barberId && b.date === selectedDate && b.status !== 'cancelled')
          .map((b) => b.time);
        const slots = generateTimeSlots(avail.open, avail.close, selectedService?.duration || 30, bookedTimes);
        setTimeSlots(slots);
      } else {
        setTimeSlots([]);
      }
    }
  }, [selectedDate, barber, barberId, selectedService]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text, from = 'user') => {
    const msg = {
      id: Date.now(),
      from,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, msg]);
    return msg;
  };

  const initChat = () => {
    setMessages([]);
    sendMessage(`Hi ${user?.name?.split(' ')[0]}! 👋 I'm ${barber?.name}. You've selected ${selectedService?.name} at ${formatPrice(selectedService?.price)}. Would you like to negotiate the price or proceed with this?`, 'barber');
  };

  const handleChatSend = () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    sendMessage(userMsg, 'user');

    // Auto barber reply
    setTimeout(() => {
      const lowerMsg = userMsg.toLowerCase();
      if (lowerMsg.includes('discount') || lowerMsg.includes('lower') || lowerMsg.includes('reduce') || lowerMsg.includes('cheaper')) {
        const offer = Math.floor(selectedService.price * 0.9);
        sendMessage(`I can offer you a 10% discount! How about ${formatPrice(offer)}? That's my best offer for quality work. 💪`, 'barber');
      } else if (lowerMsg.match(/\d{3,6}/)) {
        const offeredPrice = parseInt(lowerMsg.match(/\d{3,6}/)[0]);
        if (offeredPrice >= selectedService.price * 0.7) {
          setNegotiatedPrice(offeredPrice);
          setFinalPrice(offeredPrice);
          sendMessage(`Deal! I'll do it for ${formatPrice(offeredPrice)}. Looking forward to seeing you! ✂️`, 'barber');
        } else {
          sendMessage(`That's a bit too low for the quality I provide. I can go as low as ${formatPrice(Math.floor(selectedService.price * 0.75))}. What do you say? 🤝`, 'barber');
        }
      } else if (lowerMsg.includes('ok') || lowerMsg.includes('agree') || lowerMsg.includes('deal') || lowerMsg.includes('fine')) {
        const p = negotiatedPrice || selectedService.price;
        setFinalPrice(p);
        sendMessage(`Great! We have a deal at ${formatPrice(p)}. See you on ${selectedDate} at ${selectedTime}! 🎉`, 'barber');
      } else {
        sendMessage(`Thanks for reaching out! My listed price for ${selectedService.name} is ${formatPrice(selectedService.price)}. Feel free to make an offer if you'd like to negotiate. 😊`, 'barber');
      }
    }, 1000);
  };

  const handlePriceOffer = () => {
    if (!priceOfferInput) return;
    const offered = parseInt(priceOfferInput);
    setChatInput(`Can you do it for ₦${offered.toLocaleString()}?`);
    setPriceOfferInput('');
    handleChatSend();
  };

  const handleBooking = () => {
    if (!selectedService || !selectedDate || !selectedTime) {
      toast.error('Please complete all booking details');
      return;
    }

    const booking = createBooking({
      barberId: barber.id,
      barberName: barber.name,
      barberAvatar: barber.avatar,
      serviceId: selectedService.id,
      serviceName: selectedService.name,
      date: selectedDate,
      time: selectedTime,
      duration: selectedService.duration,
      price: finalPrice,
      originalPrice: selectedService.price,
      notes,
      negotiationMessages: messages,
    });

    toast.success('Booking confirmed! 🎉');
    router.push(`/dashboard?booking=${booking.id}`);
  };

  const getMinDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 0);
    return d.toISOString().split('T')[0];
  };

  const isDateAvailable = (dateStr) => {
    if (!barber || !dateStr) return false;
    const dayName = new Date(dateStr).toLocaleDateString('en', { weekday: 'long' }).toLowerCase();
    return barber.availability?.[dayName]?.available;
  };

  if (!barber) return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center">
      <div className="text-dark-400">Loading...</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Link href={`/barbers/${barber.id}`} className="btn-ghost p-2">
              <FiChevronLeft />
            </Link>
            <div>
              <h1 className="text-white font-display text-2xl font-bold">Book Appointment</h1>
              <p className="text-dark-400 text-sm">with {barber.name}</p>
            </div>
          </div>

          {/* Barber info strip */}
          <div className="card p-4 flex items-center gap-4 mb-8">
            <img src={barber.avatar} alt={barber.name} className="w-14 h-14 rounded-2xl object-cover" />
            <div className="flex-1">
              <div className="text-white font-semibold">{barber.name}</div>
              <div className="flex items-center gap-2">
                <StarDisplay rating={barber.rating} />
                <span className="text-dark-400 text-sm">({barber.reviewCount})</span>
              </div>
            </div>
            {selectedService && (
              <div className="text-right">
                <div className="text-xs text-dark-400">Selected</div>
                <div className="text-white font-medium">{selectedService.name}</div>
                <div className="text-gold-400 font-bold">{formatPrice(finalPrice)}</div>
              </div>
            )}
          </div>

          {/* Steps indicator */}
          <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`flex items-center gap-2 whitespace-nowrap ${i <= step ? 'text-gold-400' : 'text-dark-500'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                    i < step ? 'bg-gold-500 border-gold-500 text-dark-950' : i === step ? 'border-gold-500 text-gold-400' : 'border-dark-700 text-dark-500'
                  }`}>
                    {i < step ? <FiCheck /> : i + 1}
                  </div>
                  <span className="text-sm hidden sm:block">{s}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 ${i < step ? 'bg-gold-500' : 'bg-dark-800'}`} />
                )}
              </div>
            ))}
          </div>

          {/* Step Content */}
          <div className="card p-6">
            {/* Step 0: Service Selection */}
            {step === 0 && (
              <div>
                <h2 className="text-white font-semibold text-lg mb-4">Choose a Service</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {barber.services?.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => { setSelectedService(service); setFinalPrice(service.price); }}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        selectedService?.id === service.id
                          ? 'border-gold-500 bg-gold-500/10'
                          : 'border-dark-700 hover:border-dark-600 bg-dark-800/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{service.icon}</span>
                        <div className="flex-1">
                          <div className="text-white font-medium">{service.name}</div>
                          <div className="text-dark-400 text-sm">{service.description}</div>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-dark-500 text-xs flex items-center gap-1"><FiClock className="text-xs" /> {service.duration} min</span>
                          </div>
                        </div>
                        <div className="text-gold-400 font-bold">{formatPrice(service.price)}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Date & Time */}
            {step === 1 && (
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2"><FiCalendar /> Pick a Date</h2>
                  <input
                    type="date"
                    min={getMinDate()}
                    value={selectedDate}
                    onChange={(e) => { setSelectedDate(e.target.value); setSelectedTime(''); }}
                    className="input w-full mb-3"
                  />
                  {selectedDate && !isDateAvailable(selectedDate) && (
                    <div className="text-amber-400 text-sm flex items-center gap-2">
                      <FiInfo /> Barber is closed on this day. Please choose another date.
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-white font-semibold text-lg mb-4 flex items-center gap-2"><FiClock /> Pick a Time</h2>
                  {selectedDate && isDateAvailable(selectedDate) ? (
                    <div className="grid grid-cols-3 gap-2 max-h-64 overflow-y-auto pr-1">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot.time}
                          disabled={slot.booked}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`py-2 text-sm rounded-xl border transition-all ${
                            slot.booked ? 'border-dark-700 text-dark-600 cursor-not-allowed' :
                            selectedTime === slot.time ? 'border-gold-500 bg-gold-500/20 text-gold-400 font-medium' :
                            'border-dark-700 text-dark-300 hover:border-dark-600'
                          }`}
                        >
                          {formatTime(slot.time)}
                          {slot.booked && <div className="text-xs text-dark-600">Booked</div>}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-dark-400 text-sm">Select a date to see available times</div>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Negotiate */}
            {step === 2 && (
              <div>
                <h2 className="text-white font-semibold text-lg mb-1 flex items-center gap-2"><FiMessageSquare /> Price Negotiation</h2>
                <p className="text-dark-400 text-sm mb-4">Chat with {barber.name} to negotiate your price</p>

                <div className="flex items-center justify-between bg-dark-800 rounded-xl p-3 mb-4">
                  <div>
                    <div className="text-dark-400 text-xs">Service Price</div>
                    <div className="text-white font-semibold">{formatPrice(selectedService.price)}</div>
                  </div>
                  <div className="text-2xl">→</div>
                  <div className="text-right">
                    <div className="text-dark-400 text-xs">Negotiated Price</div>
                    <div className={`font-bold text-lg ${negotiatedPrice ? 'text-green-400' : 'text-white'}`}>
                      {formatPrice(finalPrice)}
                    </div>
                  </div>
                  {negotiatedPrice && (
                    <div className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-1 rounded-full">
                      Saved {formatPrice(selectedService.price - finalPrice)}!
                    </div>
                  )}
                </div>

                {/* Chat */}
                <div className="bg-dark-800/50 rounded-2xl border border-dark-700 overflow-hidden">
                  <div className="h-64 overflow-y-auto p-4 space-y-3">
                    {messages.length === 0 ? (
                      <div className="text-center text-dark-500 text-sm py-8">
                        <FiMessageSquare className="text-3xl mx-auto mb-2" />
                        Start the conversation to negotiate your price
                      </div>
                    ) : (
                      messages.map((msg) => (
                        <div key={msg.id} className={`flex gap-3 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}>
                          <img
                            src={msg.from === 'user' ? user?.avatar : barber.avatar}
                            alt=""
                            className="w-8 h-8 rounded-xl object-cover shrink-0"
                          />
                          <div className={`max-w-xs ${msg.from === 'user' ? 'chat-bubble-user' : 'chat-bubble-barber'}`}>
                            <p>{msg.text}</p>
                            <div className="text-xs opacity-60 mt-1">{msg.time}</div>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={chatEndRef} />
                  </div>

                  {/* Quick offers */}
                  {messages.length > 0 && (
                    <div className="px-4 py-2 border-t border-dark-700 flex gap-2 overflow-x-auto">
                      {[0.9, 0.85, 0.8, 0.75].map((mult) => {
                        const p = Math.floor(selectedService.price * mult);
                        return (
                          <button key={mult} onClick={() => { setChatInput(`Can you do ₦${p.toLocaleString()}?`); }} className="text-xs bg-gold-500/10 text-gold-400 border border-gold-500/20 px-3 py-1.5 rounded-full whitespace-nowrap hover:bg-gold-500/20 transition-colors">
                            Offer {formatPrice(p)}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="p-3 border-t border-dark-700 flex gap-2">
                    <input
                      type="text"
                      placeholder={messages.length === 0 ? 'Start negotiation...' : 'Type a message...'}
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleChatSend()}
                      className="input flex-1 py-2.5"
                    />
                    {messages.length === 0 ? (
                      <button onClick={initChat} className="btn-primary px-4 py-2.5">Start</button>
                    ) : (
                      <button onClick={handleChatSend} className="btn-primary px-4 py-2.5">
                        <FiSend />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div>
                <h2 className="text-white font-semibold text-lg mb-6 flex items-center gap-2"><FiCheck /> Confirm Booking</h2>
                <div className="space-y-3 mb-6">
                  {[
                    { label: 'Service', value: selectedService?.name },
                    { label: 'Date', value: selectedDate && new Date(selectedDate).toLocaleDateString('en', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) },
                    { label: 'Time', value: selectedTime && formatTime(selectedTime) },
                    { label: 'Duration', value: `${selectedService?.duration} minutes` },
                    { label: 'Barber', value: barber.name },
                    { label: 'Location', value: barber.location },
                    { label: 'Original Price', value: formatPrice(selectedService?.price), className: selectedService?.price !== finalPrice ? 'line-through text-dark-500' : '' },
                    ...(selectedService?.price !== finalPrice ? [{ label: 'Negotiated Price', value: formatPrice(finalPrice), className: 'text-green-400 font-bold' }] : []),
                    { label: 'Total to Pay', value: formatPrice(finalPrice), className: 'text-gold-400 font-bold text-lg' },
                  ].map(({ label, value, className }) => (
                    <div key={label} className="flex items-center justify-between py-2 border-b border-dark-800 last:border-0">
                      <span className="text-dark-400 text-sm">{label}</span>
                      <span className={`text-white text-sm font-medium ${className || ''}`}>{value}</span>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <label className="label">Special Notes (optional)</label>
                  <textarea
                    placeholder="Any special requests or notes for your barber..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="input resize-none h-20"
                  />
                </div>

                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 mb-6">
                  <p className="text-amber-400 text-sm">
                    💡 Payment is made directly to the barber at the time of service. Please arrive 5 minutes early.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-dark-800">
              <button
                onClick={() => step > 0 && setStep(step - 1)}
                className={`btn-ghost ${step === 0 ? 'opacity-0 pointer-events-none' : ''}`}
              >
                <FiChevronLeft /> Back
              </button>

              {step < STEPS.length - 1 ? (
                <button
                  onClick={() => {
                    if (step === 0 && !selectedService) { toast.error('Please select a service'); return; }
                    if (step === 1 && (!selectedDate || !selectedTime)) { toast.error('Please select date and time'); return; }
                    setStep(step + 1);
                  }}
                  className="btn-primary"
                >
                  Continue <FiChevronRight />
                </button>
              ) : (
                <button onClick={handleBooking} className="btn-primary">
                  <FiCheck /> Confirm Booking
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
