'use client';

import Image from 'next/image';
import Link from 'next/link';
import { posts as initialPosts, Post } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { blogPostGenerator } from '@/ai/flows/blog-post-generator';
import { useToast } from '@/hooks/use-toast';

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneratePost = async () => {
    setIsLoading(true);
    try {
      const newPost = await blogPostGenerator({ topic: 'últimas notícias de tecnologia' });
      
      // Check for duplicates before adding
      if (!posts.some(post => post.slug === newPost.slug)) {
        setPosts(prevPosts => [newPost, ...prevPosts]);
        toast({
            title: "Novo post gerado!",
            description: "A IA criou um novo artigo para o blog.",
        });
      } else {
        toast({
            variant: "destructive",
            title: "Post já existe",
            description: "A IA tentou gerar um post que já está na lista.",
        });
      }

    } catch (error) {
      console.error("Failed to generate blog post:", error);
      toast({
        variant: "destructive",
        title: "Erro ao gerar post",
        description: "Não foi possível criar um novo post. Tente novamente.",
      });
    } finally {
      setIsLoading(false);
    }
  };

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
          <div className="text-center mb-12">
            <Button onClick={handleGeneratePost} disabled={isLoading} size="lg">
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-5 w-5" />
              )}
              {isLoading ? 'Gerando postagem...' : 'Gerar Novo Post com IA'}
            </Button>
          </div>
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
