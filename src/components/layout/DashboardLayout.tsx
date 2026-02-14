'use client';

import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Sidebar />
      <main className="lg:ml-64 min-h-screen p-6 pt-16 lg:pt-6 pb-20 lg:pb-6">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}
