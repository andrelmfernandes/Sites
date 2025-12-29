export type Post = {
  slug: string;
  title: string;
  author: string;
  date: string;
  image: string;
  excerpt: string;
  content: string;
};

export const posts: Post[] = [
  {
    slug: 'o-futuro-da-ia',
    title: 'O Futuro da Inteligência Artificial: Tendências a Observar em 2025',
    author: 'Maria Oliveira',
    date: '15 de Julho de 2024',
    image: 'blog-post-1',
    excerpt: 'A Inteligência Artificial está evoluindo em um ritmo sem precedentes. Explore as principais tendências que moldarão o cenário da IA no próximo ano e além.',
    content: `
      <p>A Inteligência Artificial (IA) deixou de ser um conceito de ficção científica para se tornar uma ferramenta de negócios convencional. À medida que avançamos, a taxa de inovação só acelera. Aqui estão algumas das principais tendências em IA para ficar de olho em 2025:</p>
      <h3 class="font-bold text-xl my-4">1. IA Generativa Multimodal</h3>
      <p>A IA generativa, popularizada por modelos como GPT e DALL-E, está se tornando multimodal. Isso significa que os modelos podem entender e gerar conteúdo em vários formatos — texto, imagens, áudio e vídeo — simultaneamente. Imagine descrever uma cena em texto e ter um modelo de IA gerando um videoclipe fotorrealista com uma trilha sonora correspondente. As implicações para a criação de conteúdo, entretenimento e design são imensas.</p>
      <h3 class="font-bold text-xl my-4">2. IA Explicável (XAI)</h3>
      <p>À medida que os sistemas de IA se tornam mais complexos, a necessidade de transparência aumenta. A IA Explicável (XAI) foca em desenvolver modelos que não apenas fornecem previsões precisas, mas também explicam como chegaram a essas conclusões. Isso é crucial para construir confiança e para aplicações em campos regulamentados como finanças e saúde.</p>
      <h3 class="font-bold text-xl my-4">3. IA no Limite (Edge AI)</h3>
      <p>Executar modelos de IA na nuvem pode introduzir latência e preocupações com a privacidade. A Edge AI traz o poder de computação para mais perto de onde os dados são gerados — em smartphones, dispositivos IoT e sensores. Essa tendência permite o processamento em tempo real, maior privacidade e operação em ambientes com conectividade limitada.</p>
      <p>O futuro da IA é brilhante e cheio de potencial. Na PrayTech, estamos na vanguarda dessas tendências, ajudando as empresas a aproveitar o poder da IA para impulsionar a inovação.</p>
    `,
  },
  {
    slug: 'maximizando-a-eficiencia-na-nuvem',
    title: 'Maximizando a Eficiência na Nuvem: Além da Simples Migração',
    author: 'Carlos Pereira',
    date: '5 de Julho de 2024',
    image: 'blog-post-2',
    excerpt: 'Mudar para a nuvem é apenas o primeiro passo. A verdadeira otimização vem de uma gestão proativa e estratégias inteligentes. Aprenda como maximizar a eficiência de sua nuvem.',
    content: `
      <p>Muitas empresas migraram para a nuvem em busca de escalabilidade e economia de custos. No entanto, sem uma gestão adequada, os custos da nuvem podem sair do controle. Maximizar a eficiência na nuvem é um processo contínuo que vai além da migração inicial.</p>
      <h3 class="font-bold text-xl my-4">Entenda Seus Padrões de Uso</h3>
      <p>O primeiro passo para a otimização é a visibilidade. Use as ferramentas fornecidas pelo seu provedor de nuvem para monitorar o uso de recursos. Identifique recursos subutilizados, como instâncias de VM ociosas ou volumes de armazenamento não utilizados. Ferramentas de gerenciamento de custos na nuvem podem fornecer insights detalhados e recomendações.</p>
      <h3 class="font-bold text-xl my-4">Adote a Infraestrutura como Código (IaC)</h3>
      <p>A Infraestrutura como Código (IaC), usando ferramentas como Terraform ou CloudFormation, permite que você gerencie sua infraestrutura de forma programática. Isso garante consistência, reduz erros manuais e facilita o rastreamento de alterações. Também permite que você desligue ambientes de desenvolvimento e teste fora do horário de expediente, gerando economias significativas.</p>
      <p>Na PrayTech, especializamo-nos em estratégias FinOps e otimização na nuvem, garantindo que você obtenha o máximo valor do seu investimento na nuvem.</p>
    `,
  },
  {
    slug: 'a-crescente-importancia-da-ciberseguranca',
    title: 'A Crescente Importância da Cibersegurança na Transformação Digital',
    author: 'João Silva',
    date: '28 de Junho de 2024',
    image: 'blog-post-3',
    excerpt: 'À medida que as empresas adotam a transformação digital, a superfície de ataque para ameaças cibernéticas se expande. A cibersegurança não é mais uma opção — é uma necessidade.',
    content: `
      <p>A transformação digital revolucionou a forma como as empresas operam. No entanto, essa mudança para um ecossistema digital interconectado também introduziu novas vulnerabilidades. A cibersegurança deve ser um pilar fundamental de qualquer estratégia de transformação digital.</p>
      <h3 class="font-bold text-xl my-4">Uma Abordagem de Confiança Zero</h3>
      <p>O modelo de segurança tradicional de "confiar, mas verificar" não é mais suficiente. Uma abordagem de Confiança Zero (Zero Trust) assume que as ameaças podem existir tanto dentro quanto fora da rede. Ela exige verificação estrita para cada pessoa e dispositivo que tenta acessar recursos, independentemente de sua localização. Isso envolve autenticação multifator (MFA), microssegmentação e monitoramento contínuo.</p>
      <h3 class="font-bold text-xl my-4">Segurança na Nuvem e DevSecOps</h3>
      <p>Com a adoção da nuvem, a segurança se torna uma responsabilidade compartilhada. É vital entender e configurar corretamente as ferramentas de segurança do seu provedor de nuvem. Além disso, a integração da segurança no ciclo de vida de desenvolvimento de software (DevSecOps) é essencial. Ao automatizar as verificações de segurança no pipeline de CI/CD, você pode identificar e corrigir vulnerabilidades no início do processo, reduzindo o risco e o custo.</p>
      <p>Proteger seus ativos digitais é a nossa principal prioridade. Nossa equipe de cibersegurança pode ajudá-lo a construir uma defesa robusta contra as ameaças em evolução.</p>
    `,
  },
];
