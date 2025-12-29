import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { services } from '@/lib/content';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Button } from '../ui/button';

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Nossos Serviços</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Oferecemos uma gama completa de serviços de tecnologia para ajudar sua empresa a inovar e crescer.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.slice(0, 6).map((service, index) => (
            <Card key={index} className="flex flex-col group hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <CardHeader className="flex-grow">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-full">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <div className="p-6 pt-0">
                 <Link href="/services" className="text-sm font-semibold text-primary items-center gap-2 flex">
                    Saiba mais <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild size="lg" className="transition-transform hover:scale-105">
                <Link href="/services">Ver todos os serviços</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
