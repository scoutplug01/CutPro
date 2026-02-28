export const SERVICES = [
  { id: 's1', name: 'Classic Haircut', duration: 30, basePrice: 1500, icon: '✂️', description: 'Clean cut with precision styling' },
  { id: 's2', name: 'Fade Cut', duration: 45, basePrice: 2000, icon: '💈', description: 'Low, mid, or high fade with clean lines' },
  { id: 's3', name: 'Beard Trim', duration: 20, basePrice: 800, icon: '🧔', description: 'Shape and trim your beard to perfection' },
  { id: 's4', name: 'Full Shave', duration: 30, basePrice: 1200, icon: '🪒', description: 'Traditional hot towel shave experience' },
  { id: 's5', name: 'Hair Coloring', duration: 90, basePrice: 5000, icon: '🎨', description: 'Full color treatment or highlights' },
  { id: 's6', name: 'Dreadlocks', duration: 120, basePrice: 8000, icon: '🔱', description: 'Start, maintain, or style your locs' },
  { id: 's7', name: 'Braids', duration: 90, basePrice: 4000, icon: '👑', description: 'Cornrows, box braids, and more' },
  { id: 's8', name: 'Kids Haircut', duration: 25, basePrice: 1000, icon: '👦', description: 'Gentle cut for children under 12' },
  { id: 's9', name: 'Hair Treatment', duration: 60, basePrice: 3500, icon: '💆', description: 'Deep conditioning & scalp treatment' },
  { id: 's10', name: 'Eyebrow Shape', duration: 15, basePrice: 500, icon: '👁️', description: 'Clean up and shape your eyebrows' },
  { id: 's11', name: 'Combo (Cut + Beard)', duration: 60, basePrice: 2500, icon: '⭐', description: 'Haircut and beard trim bundle' },
  { id: 's12', name: 'VIP Package', duration: 120, basePrice: 10000, icon: '💎', description: 'Full grooming experience - cut, beard, treatment' },
];

export const SPECIALTIES = [
  'Fades', 'Braids', 'Dreadlocks', 'Beard Styling', 'Hair Coloring',
  'Kids Cuts', 'Traditional Shave', 'Natural Hair', 'Afro Cuts', 'Waves & Curls'
];

export const SAMPLE_BARBERS = [
  {
    id: 'barber1',
    name: 'Chukwuemeka Obi',
    email: 'chukwu@demo.com',
    password: 'demo123',
    role: 'barber',
    phone: '+234 801 234 5678',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    bio: 'With over 10 years of experience, I specialize in fade cuts and traditional braiding. My attention to detail sets me apart.',
    location: 'Port Harcourt, GRA Phase 2',
    specialties: ['Fades', 'Braids', 'Kids Cuts'],
    rating: 4.9,
    reviewCount: 128,
    totalBookings: 450,
    verified: true,
    gallery: [
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=400',
    ],
    services: [
      { ...SERVICES[0], price: 1500 },
      { ...SERVICES[1], price: 2000 },
      { ...SERVICES[6], price: 4500 },
      { ...SERVICES[7], price: 1000 },
      { ...SERVICES[10], price: 2800 },
    ],
    availability: {
      monday: { open: '08:00', close: '20:00', available: true },
      tuesday: { open: '08:00', close: '20:00', available: true },
      wednesday: { open: '08:00', close: '20:00', available: true },
      thursday: { open: '08:00', close: '20:00', available: true },
      friday: { open: '08:00', close: '20:00', available: true },
      saturday: { open: '09:00', close: '18:00', available: true },
      sunday: { open: '10:00', close: '15:00', available: false },
    },
    reviews: [
      { id: 1, userId: 'u1', userName: 'Tunde Adeyemi', userAvatar: 'https://randomuser.me/api/portraits/men/55.jpg', rating: 5, comment: 'Best barber in PH! My fade was absolutely clean. Will always come back.', createdAt: '2024-12-10T10:00:00Z' },
      { id: 2, userId: 'u2', userName: 'Ngozi Eze', userAvatar: 'https://randomuser.me/api/portraits/women/44.jpg', rating: 5, comment: 'Did my son\'s hair perfectly. He loved it! Very professional and gentle.', createdAt: '2024-12-08T14:00:00Z' },
      { id: 3, userId: 'u3', userName: 'Emeka Nwosu', userAvatar: 'https://randomuser.me/api/portraits/men/61.jpg', rating: 4, comment: 'Great skills, clean shop. Slightly late but worth the wait.', createdAt: '2024-12-05T11:00:00Z' },
    ],
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'barber2',
    name: 'Amara Johnson',
    email: 'amara@demo.com',
    password: 'demo123',
    role: 'barber',
    phone: '+234 802 345 6789',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
    bio: 'Female barber with expertise in natural hair, dreadlocks, and coloring. Creating art one head at a time.',
    location: 'Port Harcourt, Rumuola',
    specialties: ['Dreadlocks', 'Hair Coloring', 'Natural Hair', 'Braids'],
    rating: 4.8,
    reviewCount: 95,
    totalBookings: 312,
    verified: true,
    gallery: [
      'https://images.unsplash.com/photo-1580618864184-7a38f09e4f62?w=400',
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400',
      'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400',
    ],
    services: [
      { ...SERVICES[4], price: 6000 },
      { ...SERVICES[5], price: 9000 },
      { ...SERVICES[6], price: 5000 },
      { ...SERVICES[8], price: 4000 },
      { ...SERVICES[11], price: 12000 },
    ],
    availability: {
      monday: { open: '09:00', close: '19:00', available: true },
      tuesday: { open: '09:00', close: '19:00', available: true },
      wednesday: { open: '09:00', close: '19:00', available: false },
      thursday: { open: '09:00', close: '19:00', available: true },
      friday: { open: '09:00', close: '19:00', available: true },
      saturday: { open: '08:00', close: '20:00', available: true },
      sunday: { open: '10:00', close: '16:00', available: true },
    },
    reviews: [
      { id: 1, userId: 'u4', userName: 'Chidinma Okeke', userAvatar: 'https://randomuser.me/api/portraits/women/22.jpg', rating: 5, comment: 'My locs have never looked this good! Amara is gifted. Highly recommend.', createdAt: '2024-12-09T09:00:00Z' },
      { id: 2, userId: 'u5', userName: 'Blessing Okafor', userAvatar: 'https://randomuser.me/api/portraits/women/33.jpg', rating: 5, comment: 'Coloring was perfect. She really listens to what you want.', createdAt: '2024-12-07T15:00:00Z' },
    ],
    createdAt: '2024-02-01T00:00:00Z',
  },
  {
    id: 'barber3',
    name: 'Damilola Adekoya',
    email: 'dami@demo.com',
    password: 'demo123',
    role: 'barber',
    phone: '+234 803 456 7890',
    avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
    bio: 'Specializing in waves, afro cuts, and beard grooming. Trained in Lagos and Port Harcourt. Your look is my art.',
    location: 'Port Harcourt, Trans Amadi',
    specialties: ['Waves & Curls', 'Afro Cuts', 'Beard Styling', 'Traditional Shave'],
    rating: 4.7,
    reviewCount: 64,
    totalBookings: 220,
    verified: true,
    gallery: [
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400',
      'https://images.unsplash.com/photo-1570173954814-f08bec3d8b4d?w=400',
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=400',
    ],
    services: [
      { ...SERVICES[0], price: 1800 },
      { ...SERVICES[1], price: 2500 },
      { ...SERVICES[2], price: 1000 },
      { ...SERVICES[3], price: 1500 },
      { ...SERVICES[10], price: 3000 },
      { ...SERVICES[11], price: 11000 },
    ],
    availability: {
      monday: { open: '10:00', close: '21:00', available: true },
      tuesday: { open: '10:00', close: '21:00', available: true },
      wednesday: { open: '10:00', close: '21:00', available: true },
      thursday: { open: '10:00', close: '21:00', available: true },
      friday: { open: '10:00', close: '21:00', available: true },
      saturday: { open: '09:00', close: '21:00', available: true },
      sunday: { open: '11:00', close: '17:00', available: true },
    },
    reviews: [
      { id: 1, userId: 'u6', userName: 'Femi Adebayo', userAvatar: 'https://randomuser.me/api/portraits/men/72.jpg', rating: 5, comment: 'The waves he got me are immaculate. Everyone at work was asking about my barber!', createdAt: '2024-12-11T12:00:00Z' },
      { id: 2, userId: 'u7', userName: 'Kemi Olatunji', userAvatar: 'https://randomuser.me/api/portraits/women/55.jpg', rating: 4, comment: 'Beard trim was clean and precise. Good service overall.', createdAt: '2024-12-06T16:00:00Z' },
    ],
    createdAt: '2024-03-01T00:00:00Z',
  },
];

export const seedData = () => {
  if (typeof window === 'undefined') return;
  
  const seeded = localStorage.getItem('barbershop_seeded');
  if (seeded) return;

  // Seed barbers
  const existing = JSON.parse(localStorage.getItem('barbershop_barbers') || '[]');
  if (existing.length === 0) {
    localStorage.setItem('barbershop_barbers', JSON.stringify(SAMPLE_BARBERS));
  }

  // Seed users (demo accounts)
  const users = JSON.parse(localStorage.getItem('barbershop_users') || '[]');
  if (users.length === 0) {
    const demoUsers = [
      ...SAMPLE_BARBERS.map(b => ({ ...b })),
      {
        id: 'user1',
        name: 'Demo Client',
        email: 'client@demo.com',
        password: 'demo123',
        role: 'client',
        phone: '+234 800 000 0000',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        notifications: [],
        favorites: [],
        createdAt: new Date().toISOString(),
      }
    ];
    localStorage.setItem('barbershop_users', JSON.stringify(demoUsers));
  }

  localStorage.setItem('barbershop_seeded', 'true');
};

export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', minimumFractionDigits: 0 }).format(price);
};

export const formatTime = (time) => {
  const [h, m] = time.split(':');
  const hour = parseInt(h);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${ampm}`;
};

export const generateTimeSlots = (open, close, duration = 30, bookedSlots = []) => {
  const slots = [];
  let [h, m] = open.split(':').map(Number);
  const [endH, endM] = close.split(':').map(Number);

  while (h * 60 + m + duration <= endH * 60 + endM) {
    const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    slots.push({ time, booked: bookedSlots.includes(time) });
    m += duration;
    if (m >= 60) { h += Math.floor(m / 60); m = m % 60; }
  }

  return slots;
};
