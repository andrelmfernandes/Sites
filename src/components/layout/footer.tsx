import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t bg-card text-card-foreground">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="PrayTech Logo" width={24} height={24} />
            <p className="font-bold text-lg">PrayTech</p>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} PrayTech Digital Solutions. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <Link href="https://wa.me/5511996451315" target="_blank" aria-label="WhatsApp">
                <Image src="/logo_whatsapp.png" alt="WhatsApp" width={20} height={20} className="text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="https://www.instagram.com/pray__tech" target="_blank" aria-label="Instagram">
                <Instagram className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="Twitter">
              <Twitter className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="GitHub">
              <Github className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
            <Link href="#" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5 text-muted-foreground transition-colors hover:text-primary" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
