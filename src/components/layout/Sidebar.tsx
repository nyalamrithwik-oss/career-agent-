'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAppStore } from '@/store';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/chat', label: 'Chat', icon: '💬' },
  { href: '/games', label: 'Games', icon: '🎮' },
  { href: '/results', label: 'Results', icon: '📈' },
  { href: '/parent', label: 'Parent', icon: '👨‍👩‍👧' },
  { href: '/school', label: 'School', icon: '🏫' },
  { href: '/pricing', label: 'Plans', icon: '💎' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarOpen, toggleSidebar } = useAppStore();
  const { profile, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    router.push('/');
    router.refresh();
  };

  return (
    <>
      <button onClick={toggleSidebar} className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white/10 rounded-lg text-white">
        {sidebarOpen ? '✕' : '☰'}
      </button>
      <aside className={`fixed top-0 left-0 h-full w-64 bg-slate-900/95 backdrop-blur-xl border-r border-white/10 z-40 transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-6">
          <h2 className="text-xl font-bold text-white mb-1">Career Agent</h2>
          <p className="text-xs text-primary-200">AI-Powered Career Discovery</p>
        {profile && (
          <p className="text-xs text-white/60 mt-1 truncate">{profile.full_name}</p>
        )}
        </div>
        <nav className="px-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                pathname === item.href
                  ? 'bg-primary-600/30 text-white font-semibold border border-primary-500/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all">
            <span className="text-lg">🚪</span>
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
