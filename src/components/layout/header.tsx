'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const whatsappMessage = encodeURIComponent('Olá! Tenho uma dúvida sobre os serviços da PrayTech.');
const whatsappUrl = `https://wa.me/5511996451315?text=${whatsappMessage}`;

const navItems = [
  { href: '/', label: 'Início' },
  { href: '/services', label: 'Serviços' },
  { href: '/products', label: 'Produtos' },
  { href: '/about', label: 'Sobre Nós' },
  { href: '/blog', label: 'Blog' },
  { href: '/analyzer', label: 'Analisador de Tendências' },
  { href: '/contact', label: 'Contato' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label }: { href: string; label: string;}) => (
    <Link
      href={href}
      onClick={() => setIsMobileMenuOpen(false)}
      className={cn(
        'transition-colors hover:text-primary font-bold text-lg md:text-sm md:font-medium',
        pathname === href ? 'text-primary' : 'text-foreground/80'
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-6">
          <Image src="/logo.png" alt="PrayTech Logo" width={32} height={32} />
          <span className="hidden sm:inline">PrayTech</span>
        </Link>

        <div className="flex-1 flex justify-end md:justify-center items-center">
            <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
            ))}
            </nav>
        </div>


        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden ml-4">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
             <SheetTitle className="sr-only">Menu Principal</SheetTitle>
            <div className="flex flex-col gap-6 pt-10">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4" onClick={() => setIsMobileMenuOpen(false)}>
                <Image src="/logo.png" alt="PrayTech Logo" width={32} height={32} />
                PrayTech
              </Link>
              {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
              <div className="pt-4">
                <Button asChild className="w-full bg-[#25D366] text-white hover:bg-[#25D366]/90">
                    <Link href={whatsappUrl} target="_blank">
                        <Image src="/logo_whatsapp.png" alt="WhatsApp" width={16} height={16} className="mr-2" />
                        WhatsApp
                    </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
