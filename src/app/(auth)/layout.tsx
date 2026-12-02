'use client';
import Logo from "@/components/logo";
import { usePathname } from 'next/navigation';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  if (pathname === '/register' || pathname === '/complete-registration' || pathname === '/login' || pathname === '/forgot-password') {
    return <>{children}</>;
  }
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex justify-center">
            <Logo />
        </div>
        {children}
      </div>
    </div>
  );
}
