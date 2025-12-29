import { posts } from '@/lib/blog-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function BlogPreviewSection() {
  const latestPosts = posts.slice(0, 3);

  return (
    <section id="blog" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Nosso Blog</h2>
          <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto">
            Insights, notícias e tendências do mundo da tecnologia, compartilhados por nossos especialistas.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestPosts.map((post) => {
            const postImage = PlaceHolderImages.find(p => p.id === post.image);
            return (
              <Link href={`/blog/${post.slug}`} key={post.slug} className="group block">
                <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {postImage && (
                    <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                       <Image
                        src={postImage.imageUrl}
                        alt={post.title}
                        width={1200}
                        height={800}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={postImage.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{post.date} por {post.author}</p>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardDescription>{post.excerpt}</CardDescription>
                  </CardContent>
                   <div className="p-6 pt-0">
                     <span className="text-sm font-semibold text-primary items-center gap-2 flex">
                        Leia mais <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                     </span>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
         <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline" className="transition-transform hover:scale-105">
                <Link href="/blog">Ver todos os artigos</Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
