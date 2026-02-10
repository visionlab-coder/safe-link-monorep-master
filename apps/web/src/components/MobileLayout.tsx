import type { ReactNode } from 'react';

interface MobileLayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * MobileLayout Component
 * 
 * Standardizes the width to 'max-w-md mx-auto' for consistent mobile UI/UX
 * across the entire application.
 */
export default function MobileLayout({ children, className = '' }: MobileLayoutProps) {
  return (
    <div className={`relative flex flex-col min-h-screen w-full max-w-md mx-auto shadow-2xl bg-background-dark overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
