import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { BookingProvider } from '@/context/BookingContext';
import { Toaster } from 'react-hot-toast';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = {
  title: 'CutPro - Book Your Perfect Barber',
  description: 'Connect with the best barbers in Port Harcourt. Book appointments, chat with barbers, and get the perfect cut.',
  keywords: 'barber, haircut, booking, Port Harcourt, fade, dreadlocks, braids',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>
          <BookingProvider>
            {children}
            <WhatsAppButton />
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: '#2a2520',
                  color: '#eeecea',
                  border: '1px solid #4d4740',
                  borderRadius: '12px',
                },
                success: { iconTheme: { primary: '#f59e0b', secondary: '#1a1714' } },
              }}
            />
          </BookingProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
