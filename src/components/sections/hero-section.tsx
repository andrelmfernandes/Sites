import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { EnergyLines } from './energy-lines';

export function HeroSection() {
  const whatsappMessage = encodeURIComponent('Olá! Tenho uma dúvida sobre os serviços da PrayTech.');
  const whatsappUrl = `https://wa.me/5511996451315?text=${whatsappMessage}`;

  return (
    <section className="relative bg-primary text-primary-foreground pt-8 pb-20 md:pt-12 md:pb-28 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: 'url(https://www.transparenttextures.com/patterns/circuit-board.png)' }}
      ></div>
      <div className="container mx-auto text-center relative z-10 px-4">
        <div className="relative flex justify-center mb-6 h-[150px] md:h-[200px]">
            <EnergyLines className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[400px] md:h-[400px] text-accent" />
            <Image 
                src="/logo.png" 
                alt="PrayTech Logo" 
                width={200} 
                height={200} 
                className="animate-float w-[150px] h-auto md:w-[200px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
            />
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4 animate-fade-in-down">
          Inovação Digital que Impulsiona Seu Negócio
        </h1>
        <p className="text-lg md:text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
          Na PrayTech, transformamos ideias em soluções de tecnologia poderosas. Combinamos estratégia, design e engenharia para criar produtos digitais que resolvem desafios complexos e geram resultados reais.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
            <Link href="/services">Nossos Serviços</Link>
          </Button>
          <Button asChild size="lg" className="bg-[#25D366] text-black hover:bg-[#25D366]/90 transition-transform hover:scale-105">
            <Link href={whatsappUrl} target="_blank">
                <Image src="/logo_whatsapp.png" alt="WhatsApp" width={24} height={24} className="mr-2" />
                Whatsapp
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
