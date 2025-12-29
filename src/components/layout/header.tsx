'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path><path d="M14.05 6.02a9.5 9.5 0 0 1 5.93 5.93"></path><path d="M14.05 2.02a13.5 13.5 0 0 1 9.93 9.93"></path>
    </svg>
  );

const whatsappMessage = encodeURIComponent('Olá! Tenho uma dúvida sobre os serviços da PrayTech.');
const whatsappUrl = `https://wa.me/5511996451315?text=${whatsappMessage}`;

const navItems = [
  { href: '/', label: 'Início' },
  { href: '/services', label: 'Serviços' },
  { href: '/about', label: 'Sobre Nós' },
  { href: '/blog', label: 'Blog' },
  { href: '/analyzer', label: 'Analisador de Tendências' },
  { href: whatsappUrl, label: 'Contato', isExternal: true },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavLink = ({ href, label, isExternal }: { href: string; label: string; isExternal?: boolean }) => (
    <Link
      href={href}
      target={isExternal ? '_blank' : undefined}
      onClick={() => setIsMobileMenuOpen(false)}
      className={cn(
        'transition-colors hover:text-primary font-medium',
        pathname === href && !isExternal ? 'text-primary font-semibold' : 'text-foreground/80'
      )}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg mr-6">
          <Image src="/logo.png" alt="PrayTech Logo" width={32} height={32} />
          PrayTech
        </Link>

        <div className="flex-1 flex justify-between items-center">
            <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
            ))}
            </nav>

            <div className="hidden md:flex">
                <Button asChild variant="outline" size="sm" className="shadow-md">
                    <Link href={whatsappUrl} target="_blank">
                        <WhatsAppIcon className="h-4 w-4 mr-2" />
                        WhatsApp
                    </Link>
                </Button>
            </div>
        </div>


        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Abrir menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
             <SheetTitle className="sr-only">Menu Principal</SheetTitle>
            <div className="flex flex-col gap-6 pt-10">
              <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-4">
                <Image src="/logo.png" alt="PrayTech Logo" width={32} height={32} />
                PrayTech
              </Link>
              {navItems.map((item) => (
                <NavLink key={item.href} {...item} />
              ))}
              <div className="pt-4">
                <Button asChild variant="outline" className="w-full">
                    <Link href={whatsappUrl} target="_blank">
                        <WhatsAppIcon className="h-4 w-4 mr-2" />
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
