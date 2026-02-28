'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function BookPage() {
  const router = useRouter();
  useEffect(() => { router.push('/barbers'); }, [router]);
  return null;
}
