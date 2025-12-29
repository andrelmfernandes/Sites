import { ContactSection } from "@/components/sections/contact-section";

export default function ContactPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Entre em Contato</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Estamos prontos para ouvir sobre seu próximo grande projeto.
          </p>
        </div>
      </section>
      <div className="bg-card">
        <ContactSection />
      </div>
    </>
  );
}
