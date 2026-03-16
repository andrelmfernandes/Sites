import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/lib/content';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, PackageSearch } from 'lucide-react';

export default function ProductsPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Nossos Produtos</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Conheça as soluções inovadoras que desenvolvemos para transformar o seu negócio.
          </p>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          {products.length > 0 ? (
            <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
              {products.map((product) => {
                const productImage = PlaceHolderImages.find((p) => p.id === product.image);
                return (
                  <Card key={product.name} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
                    {productImage && (
                      <div className="aspect-square flex items-center justify-center p-8 bg-muted/20 overflow-hidden">
                        <Image
                          src={productImage.imageUrl}
                          alt={product.name}
                          width={400}
                          height={400}
                          className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={productImage.imageHint}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-2xl">{product.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground">{product.description}</p>
                    </CardContent>
                    <CardContent>
                      <Button asChild className="w-full">
                         <Link href={product.link} target={product.link === '#' ? '' : '_blank'}>
                             Saiba Mais
                             <ArrowRight className="ml-2 h-4 w-4" />
                         </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-16">
              <PackageSearch className="mx-auto h-16 w-16 mb-4 text-primary" />
              <h2 className="text-2xl font-semibold text-foreground">Página em Construção</h2>
              <p className="mt-2 max-w-xl mx-auto">
                Estamos preparando as apresentações de nossas soluções inovadoras. Volte em breve para conhecer os produtos da PrayTech!
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
