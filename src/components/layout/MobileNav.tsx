'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const mobileNavItems = [
  { href: '/dashboard', label: 'Home', icon: '📊' },
  { href: '/chat', label: 'Chat', icon: '💬' },
  { href: '/games', label: 'Games', icon: '🎮' },
  { href: '/results', label: 'Results', icon: '📈' },
  { href: '/pricing', label: 'Plans', icon: '💎' },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-t border-white/10 px-2 py-1 safe-area-pb">
      <div className="flex justify-around items-center">
        {mobileNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-lg transition-all ${
                isActive
                  ? 'text-purple-400'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
