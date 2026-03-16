import type { LucideIcon } from 'lucide-react';
import { Code, Cloud, Database, BrainCircuit, ShieldCheck, BarChart, Lightbulb, Headset } from 'lucide-react';

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  details: string;
}

export const services: Service[] = [
  {
    icon: Code,
    title: 'Desenvolvimento de Software Sob Medida',
    description: 'Criamos soluções de software personalizadas para atender às suas necessidades de negócios exclusivas.',
    details: 'Nossa equipe de desenvolvedores experientes trabalha em estreita colaboração com você para entender seus desafios e criar software robusto, escalável e seguro que impulsiona o crescimento. Usamos as tecnologias mais recentes para garantir que sua solução seja preparada para o futuro.',
  },
  {
    icon: Cloud,
    title: 'Soluções em Nuvem',
    description: 'Ajudamos você a migrar, gerenciar e otimizar sua infraestrutura na nuvem.',
    details: 'Seja AWS, Google Cloud ou Azure, nossos especialistas em nuvem podem projetar uma estratégia de nuvem que maximize o desempenho e minimize os custos. Oferecemos serviços de migração, gerenciamento de infraestrutura e otimização de custos.',
  },
  {
    icon: BrainCircuit,
    title: 'Inteligência Artificial e Machine Learning',
    description: 'Implemente o poder da IA para obter insights e automatizar processos.',
    details: 'Desde a análise preditiva até o processamento de linguagem natural, ajudamos você a aproveitar a IA para tomar decisões mais inteligentes, automatizar tarefas repetitivas e criar experiências de cliente personalizadas. Nossas soluções de ML são adaptadas aos seus dados e objetivos de negócios.',
  },
  {
    icon: Database,
    title: 'Análise e Visualização de Dados',
    description: 'Transforme seus dados brutos em insights acionáveis com nossos especialistas.',
    details: 'Ajudamos você a coletar, processar e analisar grandes volumes de dados. Nossos especialistas em visualização criam dashboards interativos e relatórios que tornam os dados complexos fáceis de entender, capacitando sua equipe a tomar decisões baseadas em dados.',
  },
  {
    icon: ShieldCheck,
    title: 'Consultoria em Cibersegurança',
    description: 'Proteja seus ativos digitais com nossas abrangentes avaliações de segurança.',
    details: 'No cenário digital de hoje, a segurança é primordial. Realizamos auditorias de segurança completas, testes de penetração e desenvolvemos estratégias de segurança robustas para proteger sua empresa contra ameaças cibernéticas.',
  },
  {
    icon: BarChart,
    title: 'Estratégia de Transformação Digital',
    description: 'Guiamos sua empresa através da jornada de transformação digital.',
    details: 'A transformação digital é mais do que apenas tecnologia; é sobre re-imaginar seu negócio. Trabalhamos com você para desenvolver um roteiro estratégico que integra tecnologia, processos e pessoas para impulsionar a inovação e a vantagem competitiva.',
  },
  {
    icon: Lightbulb,
    title: 'Consultoria Especializada',
    description: 'Análise detalhada das suas necessidades com estratégias personalizadas de tecnologia.',
    details: 'Nossos consultores realizam uma análise aprofundada do seu negócio para desenvolver estratégias de tecnologia personalizadas que alinham inovação com seus objetivos, garantindo o máximo retorno sobre o investimento.',
  },
  {
    icon: Headset,
    title: 'Suporte Técnico Especializado',
    description: 'Garantimos a estabilidade e o desempenho contínuo dos seus sistemas com nosso suporte proativo.',
    details: 'Nossa equipe de suporte técnico está disponível para resolver problemas rapidamente, realizar manutenções preventivas e garantir que sua operação nunca pare. Oferecemos tranquilidade para que você possa focar no seu negócio.',
  }
];

export interface Product {
    name: string;
    description: string;
    summary: string;
    image: string;
    link: string;
}

export const products: Product[] = [
  {
    name: 'RH LITE',
    summary: 'Plataforma digital para gestão de jornada e presença, focada em automatizar as rotinas de RH e garantir segurança jurídica.',
    description: 'O RH Lite é uma plataforma digital para gestão de jornada e presença, focada em automatizar as rotinas de RH e garantir segurança jurídica. Funcionalidades incluem: controle operacional com ponto eletrônico e gestão de escalas, administração de justificativas e banco de horas, uso de IA para gerar arquivos fiscais, e geração de relatórios para folha de pagamento. O objetivo é otimizar processos, aumentar a transparência e reduzir riscos trabalhistas. A contratação é baseada em licenciamento mais um valor mensal por usuário ativo.',
    image: 'product-rh-lite',
    link: 'https://wa.me/5511996451315?text=Ol%C3%A1!%20Tenho%20interesse%20no%20produto%20RH%20LITE%20e%20gostaria%20de%20saber%20mais.'
  },
  {
    name: 'StudioCar',
    summary: 'Plataforma completa para gestão de estética automotiva. Controle agendamentos, finanças, estoque e clientes em um só lugar.',
    description: 'StudioCar, uma plataforma digital integrada para o gerenciamento de estética automotiva. O sistema oferece um painel financeiro detalhado para monitorar receitas, despesas e o faturamento total da operação. Através da interface, os usuários podem organizar o agendamento de serviços em diferentes baias e controlar o histórico de ordens de serviço por cliente. Além disso, o software inclui funcionalidades avançadas, como o rastreamento de estoque de produtos com cálculos de diluição e a utilização de inteligência artificial para identificar irregularidades em lançamentos financeiros. Gestores podem ainda administrar cadastros de clientes, perfis de funcionários e planos de assinatura dentro de um ambiente de modo escuro otimizado.',
    image: 'product-studiocar',
    link: 'https://studiocar.web.app/'
  },
  {
    name: 'Painel Pet',
    summary: 'Plataforma digital desenvolvida para otimizar o atendimento e a gestão de fluxo em clínicas e hospitais veterinários.',
    description: 'O Painel Pet é uma plataforma digital avançada projetada para otimizar a gestão de fluxo e o atendimento em centros veterinários. Através de uma interface centralizada, o sistema permite o controle de múltiplas unidades hospitalares, oferecendo ferramentas para monitorar chamadas em tempo real e gerar relatórios de produtividade. Os recursos incluem a personalização de alertas sonoros e visuais, além de configurações rígidas de segurança e privacidade dos dados dos clientes. O software busca profissionalizar a recepção, reduzindo o ruído ambiental e garantindo uma experiência mais humanizada tanto para os tutores quanto para os animais. Com foco na eficiência operacional, a solução facilita a organização de grandes redes hospitalares por meio de um painel administrativo intuitivo.',
    image: 'product-painel-pet',
    link: 'http://painelpet.web.app/'
  },
  {
    name: 'Kroz Adm',
    summary: 'Plataforma que centraliza o controle financeiro, operacional e fiscal da sua matriz e filiais, com uma interface intuitiva.',
    description: 'O Kroz ADM é uma plataforma de gestão empresarial projetada para centralizar o controle financeiro, operacional e fiscal de uma organização. O sistema oferece ferramentas completas para o monitoramento de fluxo de caixa, registro de receitas e automação do processo de compras e cotações. Através de uma interface intuitiva, os usuários podem gerenciar múltiplas unidades de negócio, configurar permissões de acesso personalizadas e acompanhar indicadores de desempenho em tempo real. A estrutura de custos é escalável, cobrando uma mensalidade base para a matriz e valores reduzidos para cada filial adicionada. Em suma, a solução busca simplificar a administração cotidiana e fornecer dados estratégicos para facilitar a tomada de decisão dos gestores.',
    image: 'product-kroz-adm',
    link: 'https://krozadm.com.br/'
  },
  {
    name: 'Team RK',
    summary: 'Aprenda a pescar com o especialista Ricardo Kuboda. Cursos práticos para iniciantes, focados em técnica e resultados.',
    description: 'No RK Fishing, a experiência de Ricardo Kuboda vai além das telas do YouTube. Especialista em peixes de água doce, Ricardo dedica-se agora a formar a nova geração de pescadores através de cursos especializados para iniciantes. Com uma didática clara e focada na prática, ele ensina o "passo a passo" para quem quer começar do jeito certo na pesca esportiva, evitando erros comuns e garantindo as primeiras grandes fisgadas. Se você busca técnica, ética no pesque e solte e resultados reais, o conteúdo de Ricardo Kuboda é o seu guia definitivo.',
    image: 'product-team-rk',
    link: 'https://wa.me/5511996451315?text=Ol%C3%A1!%20Tenho%20interesse%20no%20curso%20Team%20RK%20e%20gostaria%20de%20saber%20mais.'
  },
  {
    name: 'Fishing Masters',
    summary: 'O Fishing Masters é uma plataforma digital completa voltada para a gestão e o engajamento na pesca esportiva.',
    description: 'O Fishing Masters é uma plataforma digital completa voltada para a gestão e o engajamento na pesca esportiva. O sistema integra funcionalidades de rede social com ferramentas administrativas, permitindo que o usuário tenha o controle total de sua jornada no esporte. Principais Recursos: Gestão de Capturas: Registro detalhado de atividades e histórico de conquistas. Ecossistema Competitivo: Acesso a rankings oficiais, torneios e clubes exclusivos. Análise de Dados: Dashboards com estatísticas de desempenho personalizadas. Rede de Parceiros: Localizador de pesqueiros e benefícios comerciais (descontos). Perfil do Atleta: Espaço individual para gestão de dados e networking na comunidade.',
    image: 'product-fishing-masters',
    link: 'https://wa.me/5511996451315?text=Ol%C3%A1!%20Tenho%20interesse%20no%20produto%20Fishing%20Masters%20e%20gostaria%20de%20saber%20mais.'
  }
];

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const teamMembers: TeamMember[] = [
  {
    name: 'João Silva',
    role: 'CEO & Fundador',
    image: 'team-member-1',
    bio: 'Com mais de 15 anos de experiência na indústria de tecnologia, João fundou a PrayTech com a visão de criar soluções inovadoras que resolvem problemas de negócios do mundo real. Sua paixão é ajudar as empresas a prosperar na era digital.',
  },
  {
    name: 'Maria Oliveira',
    role: 'Diretora de Tecnologia (CTO)',
    image: 'team-member-2',
    bio: 'Maria é a mente brilhante por trás de nossa excelência técnica. Com um profundo conhecimento em arquitetura de nuvem e IA, ela lidera nossa equipe de desenvolvimento para criar produtos de ponta que são escaláveis e seguros.',
  },
  {
    name: 'Carlos Pereira',
    role: 'Chefe de Produto',
    image: 'team-member-3',
    bio: 'Carlos é especialista em traduzir as necessidades do cliente em produtos de tecnologia incríveis. Ele garante que cada solução que entregamos não seja apenas tecnicamente sólida, mas também intuitiva e focada no usuário.',
  },
];
