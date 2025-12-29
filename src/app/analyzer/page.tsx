import { AnalyzerForm } from './analyzer-form';

export default function AnalyzerPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Analisador de Tendências de Tecnologia</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Use nossa ferramenta de IA para prever as próximas grandes tendências tecnológicas e identificar áreas de investimento promissoras para sua indústria.
          </p>
        </div>
      </section>
      <section className="py-20 md:py-28">
        <div className="container mx-auto max-w-4xl">
          <AnalyzerForm />
        </div>
      </section>
    </>
  );
}
