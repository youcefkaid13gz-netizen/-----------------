'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Users,
  QrCode,
  ClipboardList,
  UtensilsCrossed,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { useUser } from '@/hooks/use-user';
import { Logo } from '../logo';
import { Button } from '../ui/button';

export function AppSidebar() {
  const pathname = usePathname();
  const { user } = useUser();

  const navItems = [
    { href: '/', label: 'لوحة الإحصائيات', icon: Home, roles: ['admin', 'distributor'] },
    { href: '/beneficiaries', label: 'إدارة المستفيدين', icon: Users, roles: ['admin', 'distributor'] },
    { href: '/distribution', label: 'مسح QR وتوزيع', icon: QrCode, roles: ['admin', 'distributor'] },
    { href: '/meal', label: 'وجبة اليوم', icon: UtensilsCrossed, roles: ['admin'] },
  ];

  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-16 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Logo />
      </div>
      <div className="flex-1">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          {navItems.filter(item => user && item.roles.includes(user.role)).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-3 text-muted-foreground transition-all hover:text-primary',
                { 'bg-muted text-primary': pathname === item.href }
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
