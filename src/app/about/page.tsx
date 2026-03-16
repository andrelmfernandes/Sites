import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <>
      <section className="py-20 md:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold">Nossa História</h1>
          <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/80">
            Conheça a jornada que faz da PrayTech um parceiro de tecnologia confiável e inovador.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold mb-4">Nossa Missão & Visão</h2>
              <p className="text-muted-foreground mb-4">
                <strong>Missão:</strong> Capacitar empresas com soluções de tecnologia personalizadas e de ponta que impulsionam o crescimento, a eficiência e a inovação. Nós nos esforçamos para ser mais do que apenas um fornecedor de serviços; nosso objetivo é ser um parceiro estratégico no sucesso digital de nossos clientes.
              </p>
              <p className="text-muted-foreground">
                <strong>Visão:</strong> Ser um líder reconhecido na transformação digital, conhecido por nossa expertise técnica, pensamento criativo e compromisso inabalável com o sucesso do cliente. Aspiramos a moldar um futuro onde a tecnologia crie oportunidades ilimitadas para empresas de todos os tamanhos.
              </p>
            </div>
             <div>
                <h2 className="text-3xl font-bold mb-4">Nossos Valores</h2>
                <ul className="list-disc list-inside text-muted-foreground space-y-2">
                    <li><strong>Inovação:</strong> Abraçamos a mudança e buscamos constantemente novas maneiras de resolver problemas.</li>
                    <li><strong>Parceria:</strong> Construímos relacionamentos duradouros baseados na confiança e no sucesso mútuo.</li>
                    <li><strong>Excelência:</strong> Buscamos a mais alta qualidade em tudo o que fazemos, desde o código até o suporte ao cliente.</li>
                    <li><strong>Integridade:</strong> Operamos com transparência e honestidade em todas as nossas interações.</li>
                </ul>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold">Conheça Nossos Produtos</h2>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl mx-auto mb-8">
              Explore as soluções que desenvolvemos para enfrentar desafios complexos e impulsionar a inovação.
            </p>
            <Button asChild size="lg" className="transition-transform hover:scale-105">
                <Link href="/products">Ver produtos</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
