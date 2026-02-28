'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { SERVICES, SPECIALTIES, formatPrice } from '@/lib/data';
import { FiUser, FiMail, FiPhone, FiMapPin, FiSave, FiPlus, FiTrash2, FiScissors, FiClock } from 'react-icons/fi';
import toast from 'react-hot-toast';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('account');
  const [barberData, setBarberData] = useState(null);
  const [form, setForm] = useState({});
  const [services, setServices] = useState([]);
  const [availability, setAvailability] = useState({});
  const [selectedSpecialties, setSelectedSpecialties] = useState([]);
  const [addingService, setAddingService] = useState(false);
  const [newService, setNewService] = useState({ id: '', price: '' });

  useEffect(() => {
    if (!user) { router.push('/auth/login'); return; }
    setForm({ name: user.name, email: user.email, phone: user.phone || '', location: user.location || '', bio: user.bio || '' });

    if (user.role === 'barber') {
      const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
      const found = barbers.find((b) => b.id === user.id);
      if (found) {
        setBarberData(found);
        setServices(found.services || []);
        setAvailability(found.availability || {});
        setSelectedSpecialties(found.specialties || []);
      }
    }
  }, [user, router]);

  const saveAccount = () => {
    updateUser({ ...form });
    if (user.role === 'barber') {
      const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
      const idx = barbers.findIndex((b) => b.id === user.id);
      if (idx !== -1) {
        barbers[idx] = { ...barbers[idx], name: form.name, phone: form.phone, location: form.location, bio: form.bio };
        localStorage.setItem('barbershop_barbers', JSON.stringify(barbers));
      }
    }
    toast.success('Profile updated! ✅');
  };

  const saveBarberSettings = () => {
    const barbers = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
    const idx = barbers.findIndex((b) => b.id === user.id);
    if (idx !== -1) {
      barbers[idx] = { ...barbers[idx], services, availability, specialties: selectedSpecialties };
      localStorage.setItem('barbershop_barbers', JSON.stringify(barbers));
    }
    toast.success('Barber settings saved! ✂️');
  };

  const addService = () => {
    if (!newService.id || !newService.price) { toast.error('Select a service and enter price'); return; }
    const base = SERVICES.find((s) => s.id === newService.id);
    if (!base) return;
    if (services.find((s) => s.id === newService.id)) { toast.error('Service already added'); return; }
    setServices([...services, { ...base, price: parseInt(newService.price) }]);
    setNewService({ id: '', price: '' });
    setAddingService(false);
  };

  const removeService = (id) => {
    setServices(services.filter((s) => s.id !== id));
  };

  const toggleSpecialty = (s) => {
    setSelectedSpecialties((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const updateAvailability = (day, field, value) => {
    setAvailability((prev) => ({ ...prev, [day]: { ...prev[day], [field]: value } }));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-dark-950">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center gap-5 mb-8">
            <div className="relative">
              <img src={user.avatar} alt="" className="w-20 h-20 rounded-2xl object-cover border-2 border-gold-500/30" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">{user.name}</h1>
              <p className="text-dark-400 capitalize">{user.role} · {user.email}</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-dark-800 mb-8">
            {[
              { key: 'account', label: 'Account Settings' },
              ...(user.role === 'barber' ? [
                { key: 'services', label: 'My Services' },
                { key: 'availability', label: 'Availability' },
                { key: 'specialties', label: 'Specialties' },
              ] : []),
            ].map((tab) => (
              <button key={tab.key} onClick={() => setActiveTab(tab.key)} className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors -mb-px whitespace-nowrap ${activeTab === tab.key ? 'border-gold-500 text-gold-400' : 'border-transparent text-dark-400 hover:text-dark-200'}`}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="card p-6 space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="label">Full Name</label>
                  <div className="relative"><FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" /><input type="text" value={form.name || ''} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input pl-11" /></div>
                </div>
                <div>
                  <label className="label">Email</label>
                  <div className="relative"><FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" /><input type="email" value={form.email || ''} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input pl-11" /></div>
                </div>
                <div>
                  <label className="label">Phone Number</label>
                  <div className="relative"><FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" /><input type="tel" value={form.phone || ''} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input pl-11" /></div>
                </div>
                <div>
                  <label className="label">Location</label>
                  <div className="relative"><FiMapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" /><input type="text" value={form.location || ''} onChange={(e) => setForm({ ...form, location: e.target.value })} className="input pl-11" /></div>
                </div>
              </div>
              {user.role === 'barber' && (
                <div>
                  <label className="label">Bio / About</label>
                  <textarea value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="input resize-none h-28" placeholder="Tell clients about yourself..." />
                </div>
              )}
              <button onClick={saveAccount} className="btn-primary"><FiSave /> Save Changes</button>
            </div>
          )}

          {/* Services Tab */}
          {activeTab === 'services' && user.role === 'barber' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold">My Services ({services.length})</h2>
                <button onClick={() => setAddingService(true)} className="btn-primary py-2 text-sm"><FiPlus /> Add Service</button>
              </div>

              {addingService && (
                <div className="card p-5 mb-4 border-gold-500/20">
                  <h3 className="text-white font-medium mb-3">Add New Service</h3>
                  <div className="grid md:grid-cols-3 gap-3">
                    <select value={newService.id} onChange={(e) => setNewService({ ...newService, id: e.target.value })} className="input col-span-2">
                      <option value="">Select a service...</option>
                      {SERVICES.filter((s) => !services.find((sv) => sv.id === s.id)).map((s) => (
                        <option key={s.id} value={s.id}>{s.icon} {s.name} (Base: ₦{s.basePrice.toLocaleString()})</option>
                      ))}
                    </select>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400 text-sm">₦</span>
                      <input type="number" placeholder="Your price" value={newService.price} onChange={(e) => setNewService({ ...newService, price: e.target.value })} className="input pl-8" />
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={addService} className="btn-primary py-2 text-sm">Add Service</button>
                    <button onClick={() => setAddingService(false)} className="btn-ghost py-2 text-sm">Cancel</button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {services.map((service) => (
                  <div key={service.id} className="card p-4 flex items-center gap-4">
                    <span className="text-2xl">{service.icon}</span>
                    <div className="flex-1">
                      <div className="text-white font-medium">{service.name}</div>
                      <div className="text-dark-400 text-sm">{service.duration} min · {service.description}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400 text-sm">₦</span>
                        <input
                          type="number"
                          value={service.price}
                          onChange={(e) => setServices(services.map((s) => s.id === service.id ? { ...s, price: parseInt(e.target.value) || 0 } : s))}
                          className="input pl-7 w-28 py-2 text-sm"
                        />
                      </div>
                      <button onClick={() => removeService(service.id)} className="text-red-400 hover:text-red-300 p-2">
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
                {services.length === 0 && <div className="text-center py-10 text-dark-400">No services yet. Add your first service!</div>}
              </div>

              {services.length > 0 && (
                <button onClick={saveBarberSettings} className="btn-primary mt-6"><FiSave /> Save Services</button>
              )}
            </div>
          )}

          {/* Availability Tab */}
          {activeTab === 'availability' && user.role === 'barber' && (
            <div>
              <div className="card divide-y divide-dark-800">
                {DAYS.map((day) => {
                  const slot = availability[day] || { open: '09:00', close: '18:00', available: false };
                  return (
                    <div key={day} className="flex items-center gap-4 p-4 flex-wrap">
                      <div className="w-28">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={slot.available || false}
                            onChange={(e) => updateAvailability(day, 'available', e.target.checked)}
                            className="w-4 h-4 accent-gold-500"
                          />
                          <span className={`capitalize font-medium ${slot.available ? 'text-white' : 'text-dark-500'}`}>{day}</span>
                        </label>
                      </div>
                      {slot.available ? (
                        <div className="flex items-center gap-3">
                          <div>
                            <label className="text-xs text-dark-400 block mb-1">Open</label>
                            <input type="time" value={slot.open || '09:00'} onChange={(e) => updateAvailability(day, 'open', e.target.value)} className="input py-2 text-sm w-32" />
                          </div>
                          <div className="text-dark-500 mt-5">—</div>
                          <div>
                            <label className="text-xs text-dark-400 block mb-1">Close</label>
                            <input type="time" value={slot.close || '18:00'} onChange={(e) => updateAvailability(day, 'close', e.target.value)} className="input py-2 text-sm w-32" />
                          </div>
                        </div>
                      ) : (
                        <span className="text-dark-500 text-sm">Closed</span>
                      )}
                    </div>
                  );
                })}
              </div>
              <button onClick={saveBarberSettings} className="btn-primary mt-6"><FiSave /> Save Availability</button>
            </div>
          )}

          {/* Specialties Tab */}
          {activeTab === 'specialties' && user.role === 'barber' && (
            <div>
              <div className="card p-6">
                <h3 className="text-white font-medium mb-4">Select Your Specialties</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {SPECIALTIES.map((s) => (
                    <button key={s} onClick={() => toggleSpecialty(s)} className={`px-4 py-2 rounded-xl border text-sm transition-all ${selectedSpecialties.includes(s) ? 'bg-gold-500/20 text-gold-400 border-gold-500/40' : 'bg-dark-800 text-dark-400 border-dark-700 hover:border-dark-600'}`}>
                      {s}
                    </button>
                  ))}
                </div>
                <button onClick={saveBarberSettings} className="btn-primary"><FiSave /> Save Specialties</button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
