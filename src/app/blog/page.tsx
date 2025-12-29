import Image from 'next/image';
import Link from 'next/link';
import { posts } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export default function BlogPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Blog da PrayTech</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Fique por dentro das últimas novidades em tecnologia, insights e tendências do setor.
          </p>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => {
              const postImage = PlaceHolderImages.find((p) => p.id === post.image);
              return (
                <Link href={`/blog/${post.slug}`} key={post.slug} className="group block">
                  <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    {postImage && (
                      <div className="aspect-w-16 aspect-h-9 overflow-hidden">
                        <Image
                          src={postImage.imageUrl}
                          alt={post.title}
                          width={400}
                          height={225}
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
                      <p>{post.excerpt}</p>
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
        </div>
      </section>
    </>
  );
}
