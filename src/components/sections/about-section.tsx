import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us-image');

  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre a PrayTech</h2>
            <p className="text-muted-foreground mb-6 text-lg">
              Somos uma equipe de tecnólogos apaixonados dedicados a criar soluções digitais excepcionais. Nossa missão é capacitar empresas com tecnologia de ponta, permitindo-lhes alcançar seu pleno potencial. Combinamos experiência técnica com uma abordagem centrada no cliente para entregar resultados que importam.
            </p>
            <Button asChild size="lg" className="transition-transform hover:scale-105">
              <Link href="/about">Conheça nossa história</Link>
            </Button>
          </div>
          <div className="order-1 md:order-2">
            {aboutImage && (
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
                data-ai-hint={aboutImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
