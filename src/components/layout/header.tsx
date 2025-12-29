'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, CircuitBoard } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { href: '/', label: 'Início' },
  { href: '/services', label: 'Serviços' },
  { href: '/about', label: 'Sobre Nós' },
  { href: '/blog', label: 'Blog' },
  { href: '/analyzer', label: 'Analisador de Tendências' },
  { href: '/contact', label: 'Contato' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      onClick={() => setIsMobileMenuOpen(false)}
      className={cn(
        'transition-colors hover:text-primary',
        pathname === href ? 'text-primary font-semibold' : 'text-foreground/80'
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <CircuitBoard className="h-7 w-7 text-primary" />
          PrayTech
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          {navItems.map((item) => (
            <NavLink key={item.href} {...item} />
          ))}
        </nav>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col gap-6 pt-10">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
                <CircuitBoard className="h-7 w-7 text-primary" />
                PrayTech
              </Link>
              {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
