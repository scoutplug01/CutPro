import Link from 'next/link';
import { FiScissors } from 'react-icons/fi';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-950 hero-bg flex items-center justify-center">
      <div className="text-center">
        <div className="font-display text-[150px] font-bold text-dark-800 leading-none select-none">404</div>
        <FiScissors className="text-gold-400 text-5xl mx-auto mb-4 rotate-45 -mt-8" />
        <h2 className="text-white text-2xl font-bold mb-2">Page Not Found</h2>
        <p className="text-dark-400 mb-8">Looks like this page got a bad haircut and disappeared.</p>
        <Link href="/" className="btn-primary">Go Back Home</Link>
      </div>
    </div>
  );
}
