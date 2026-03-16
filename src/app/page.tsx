import { HeroSection } from '@/components/sections/hero-section';
import { ProductsSection } from '@/components/sections/products-section';
import { ServicesSection } from '@/components/sections/services-section';
import { BlogPreviewSection } from '@/components/sections/blog-preview-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ProductsSection />
      <ServicesSection />
      <BlogPreviewSection />
      <ContactSection />
    </div>
  );
}
