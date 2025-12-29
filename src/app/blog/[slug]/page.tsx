import { notFound } from 'next/navigation';
import Image from 'next/image';
import { posts } from '@/lib/blog-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const postImage = PlaceHolderImages.find((p) => p.id === post.image);

  return (
    <>
      <section className="py-12 md:py-20 bg-card">
        <div className="container mx-auto max-w-4xl text-center px-4">
            <h1 className="text-3xl md:text-5xl font-bold">{post.title}</h1>
            <p className="mt-4 text-muted-foreground">
                Publicado em {post.date} por {post.author}
            </p>
        </div>
      </section>

      {postImage && (
        <div className="container mx-auto max-w-5xl my-8 px-4">
            <Image
                src={postImage.imageUrl}
                alt={post.title}
                width={1200}
                height={600}
                className="w-full h-auto rounded-lg shadow-lg object-cover aspect-[2/1]"
                data-ai-hint={postImage.imageHint}
            />
        </div>
      )}
      
      <article className="container mx-auto max-w-4xl py-8 px-4">
          <div
            className="prose lg:prose-xl max-w-none text-foreground/90 prose-headings:text-foreground prose-strong:text-foreground"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
      </article>
    </>
  );
}
