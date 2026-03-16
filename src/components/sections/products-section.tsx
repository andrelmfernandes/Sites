'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ArrowRight } from 'lucide-react';
import Autoplay from 'embla-carousel-autoplay';

export function ProductsSection() {
    const plugin = React.useRef(
        Autoplay({ delay: 20000, stopOnInteraction: true })
    );

    if (products.length === 0) {
        return null;
    }

  return (
    <section id="products" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Nossos Produtos</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Explore nossas soluções inovadoras projetadas para transformar o seu negócio.
          </p>
        </div>
        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {products.map((product) => {
              const productImage = PlaceHolderImages.find((p) => p.id === product.image);
              return (
                <CarouselItem key={product.name}>
                  <div className="p-1">
                    <Card className="overflow-hidden">
                      <div className="grid md:grid-cols-2 items-center">
                        {productImage && (
                          <div className="aspect-video md:aspect-square flex items-center justify-center p-8 bg-muted/20 overflow-hidden">
                            <Image
                              src={productImage.imageUrl}
                              alt={product.name}
                              width={600}
                              height={600}
                              className="w-full h-full object-contain"
                              data-ai-hint={productImage.imageHint}
                            />
                          </div>
                        )}
                        <div className="flex flex-col p-8">
                          <CardHeader>
                            <CardTitle className="text-3xl mb-4">{product.name}</CardTitle>
                          </CardHeader>
                          <CardContent className="flex-grow">
                            <p className="text-muted-foreground text-lg mb-6">{product.summary}</p>
                            <Button asChild size="lg" className="transition-transform hover:scale-105">
                               <Link href={product.link === '#' ? '/products' : product.link} target={product.link === '#' ? '' : '_blank'}>
                                   Saiba Mais
                                   <ArrowRight className="ml-2 h-4 w-4" />
                               </Link>
                            </Button>
                          </CardContent>
                        </div>
                      </div>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
