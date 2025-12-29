'use server';

/**
 * @fileOverview An AI flow for generating blog posts from tech news.
 *
 * - blogPostGenerator - A function that generates a blog post about a given topic.
 * - BlogPostGeneratorInput - The input type for the blogPostGenerator function.
 * - BlogPostGeneratorOutput - The return type for the blogPost-generator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Post } from '@/lib/blog-data';

// Mock tool for web search. In a real scenario, this would use a web search API.
const searchWebTool = ai.defineTool(
    {
      name: 'searchWeb',
      description: 'Searches the web for recent technology news articles.',
      inputSchema: z.object({ query: z.string() }),
      outputSchema: z.array(
        z.object({
          title: z.string(),
          url: z.string(),
          snippet: z.string(),
          source: z.string(),
        })
      ),
    },
    async ({ query }) => {
      console.log(`Searching web for: ${query}`);
      // Returning mock data as we can't perform live web searches.
      return [
        {
          title: 'The Rise of Quantum Computing in 2024',
          url: 'https://www.techcrunch.com/s/quantum-computing-2024',
          snippet: 'Quantum computing is poised to revolutionize industries by solving problems currently intractable for classical computers. Companies like Google and IBM are making significant strides...',
          source: 'TechCrunch',
        },
        {
            title: 'AI Ethics: A Growing Concern for Developers',
            url: 'https://www.wired.com/story/ai-ethics-developers/',
            snippet: 'As artificial intelligence becomes more integrated into our daily lives, the ethical implications are becoming a major focus for developers and policymakers alike.',
            source: 'Wired',
        }
      ];
    }
);


const BlogPostGeneratorInputSchema = z.object({
  topic: z.string().describe('The topic for the blog post, e.g., "latest AI trends".'),
});
export type BlogPostGeneratorInput = z.infer<typeof BlogPostGeneratorInputSchema>;

const BlogPostGeneratorOutputSchema = z.object({
    slug: z.string().describe("A URL-friendly slug for the post."),
    title: z.string().describe("The title of the blog post."),
    author: z.string().describe("The author of the post, which should be 'IA da PrayTech'."),
    date: z.string().describe("The publication date in the format 'DD de MMMM de YYYY'."),
    image: z.string().describe("An ID for a relevant placeholder image, like 'blog-post-ai' or 'blog-post-cloud'."),
    excerpt: z.string().describe("A short summary of the blog post."),
    content: z.string().describe("The full content of the blog post in HTML format, including paragraphs and headers. It MUST include a final paragraph with credit to the original source."),
});
export type BlogPostGeneratorOutput = z.infer<typeof BlogPostGeneratorOutputSchema>;


export async function blogPostGenerator(input: BlogPostGeneratorInput): Promise<Post> {
    const result = await blogPostGeneratorFlow(input);

    const newPost: Post = {
        ...result,
        date: new Date().toLocaleDateString('pt-BR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
        }).replace(/ de /g, ' de '), // Format date correctly
    };
    return newPost;
}


const prompt = ai.definePrompt({
    name: 'blogPostGeneratorPrompt',
    input: { schema: BlogPostGeneratorInputSchema },
    output: { schema: BlogPostGeneratorOutputSchema },
    tools: [searchWebTool],
    prompt: `
        You are an expert tech blogger for PrayTech. Your task is to write a new blog post in Brazilian Portuguese.
        
        1.  Use the 'searchWeb' tool to find recent articles about the topic: {{{topic}}}.
        2.  Based on the search results, write an engaging and informative blog post.
        3.  The post must be in Brazilian Portuguese. If the source material is in another language, translate and adapt it naturally.
        4.  The author should always be "IA da PrayTech".
        5.  Generate a suitable slug, title, excerpt, and image ID.
        6.  The content must be in HTML format.
        7.  **Crucially**, at the end of the content, you MUST include a final paragraph crediting the original source. For example: "<p><em>Fonte da notícia: [Nome da Fonte].</em></p>".
    `,
});


const blogPostGeneratorFlow = ai.defineFlow(
  {
    name: 'blogPostGeneratorFlow',
    inputSchema: BlogPostGeneratorInputSchema,
    outputSchema: BlogPostGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
