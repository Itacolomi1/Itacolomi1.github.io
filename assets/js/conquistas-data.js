/* Add future years with the same structure. Order within each array defines presentation order.
 * Optional evidence on any card: links: [{ label: "...", url: "https://..." }],
 * images: [{ src: "assets/img/...", alt: "Descrição da imagem", caption: "..." }].
 * Leave these arrays empty until real materials are available.
 *
 * LINKEDIN POST INTEGRATION:
 * ==========================
 * Cards can now include LinkedIn post embeds using the 'linkedinPost' property.
 * When a linkedinPost object is present, it displays the post URL and preview image.
 *
 * HOW TO GET LINKEDIN POST URLS:
 * 1. Navigate to the LinkedIn post you want to reference
 * 2. Click the "..." (More) menu on the post
 * 3. Copy the URL from your browser address bar (it will look like):
 *    https://www.linkedin.com/feed/update/urn:li:share:XXXXXXXXXXXXXXXXXX
 * 4. Use this URL in the linkedinPost.url field
 * 5. Add a corresponding preview image at assets/img/linkedin/linkedin-[identifier].png
 *
 * PLACEHOLDER LOCATIONS (search for PLACEHOLDER_ to find all):
 * - PLACEHOLDER_AWS_SUMMIT: AWS Summit participation card
 * - PLACEHOLDER_INTEL_TRAINING: Intel Training participation card
 * - PLACEHOLDER_SECRETS_GUARDIAN: Secrets Guardian personal project card
 *
 * TROUBLESHOOTING:
 * - If embed doesn't display: Ensure the LinkedIn post is set to public visibility
 * - If preview image doesn't load: Verify the preview image path is correct
 * - For private posts: Request access or change post visibility to public
 *
 * EXAMPLE URL FORMAT:
 * linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:1234567890123456789", preview: "assets/img/linkedin/linkedin-identifier.png" }
 */
window.achievementsByYear = {
  "2026": {
    summary: "Arquitetura, dados e conhecimento: um ano de entregas e evolução técnica.",
    metrics: [
      {
        value: "60%", label: "menos tempo de exportação", before: "5h", after: "2h",
        detail: "Adoção da solução innersource Itaú EchoBridge na exportação de dados.",
        target: "impactos", icon: "bi-arrow-down-right"
      },
      {
        value: "86,7%", label: "menos latência no Kafka", before: "120 ms", after: "16 ms",
        detail: "Redução aproximada do tempo médio de recebimento do ACK do broker.",
        target: "impactos", icon: "bi-lightning-charge"
      },
      {
        value: "03", label: "certificações AWS", detail: "Data Engineer, Machine Learning e Solutions Architect.",
        target: "desenvolvimento", icon: "bi-patch-check"
      }
    ],
    sections: [
      {
        id: "iufilefactory", navigation: "IUFileFactory", number: "02",
        kicker: "Contribuição no projeto", title: "IUFileFactory",
        description: "Evolução do antigo MAP CNAB, com atuação em arquitetura AWS, qualidade de dados e operação.",
        cards: [
          {
            featured: true, category: "Qualidade de dados", title: "Validação antes da geração do CNAB",
            context: "A principal fonte de dados apresentava inconsistências de saldo e ausência de lançamentos, gerando incidentes e impacto de imagem.",
            contribution: "Desenho da arquitetura e implementação das validações de qualidade dos dados do IUFileFactory.",
            result: "A geração do CNAB é bloqueada quando os dados estão inconsistentes. Os casos barrados são listados com os motivos e podem ser reprocessados quando apropriado.",
            tags: ["Qualidade de dados", "Arquitetura", "CNAB"], links: [], images: []
          },
          {
            category: "Arquitetura e desenvolvimento", title: "Evolução contínua da solução",
            contribution: "Atuação na evolução ativa da arquitetura AWS do CNAB e aceleração do desenvolvimento com Copilot e SDD.",
            tags: ["AWS", "Copilot", "SDD"], links: [], images: []
          },
          {
            category: "Observabilidade e operação", title: "Visibilidade sobre a aplicação",
            contribution: "Criação de dashboards, métricas customizadas e alarmes no Datadog, além de atuação na análise de incidentes.",
            tags: ["Datadog", "Observabilidade", "Incidentes"], links: [], images: []
          }
        ]
      },
      {
        id: "impactos", navigation: "Impactos técnicos", number: "03",
        kicker: "Engenharia aplicada", title: "Impactos técnicos",
        description: "Mudanças na implementação para melhorar desempenho e permitir escalabilidade.",
        cards: [
          {
            category: "Exportação de dados", title: "De 5 horas para 2 horas",
            contribution: "Implementação da solução innersource Itaú EchoBridge na exportação de dados.",
            result: "Redução de 3 horas no processo de exportação, equivalente a 60% do tempo anterior.",
            tags: ["EchoBridge", "Itaú", "Desempenho"], links: [], images: []
          },
          {
            category: "Escalabilidade", title: "Escala contínua dos pods",
            context: "Conflito entre Genos e Kubernetes durante o scale out.",
            contribution: "Resolução do conflito entre as duas soluções.",
            result: "Escalabilidade contínua do pod durante todo o evento de scale out.",
            tags: ["Genos", "Kubernetes", "Scale out"], links: [], images: []
          },
          {
            category: "Mensageria", title: "Kafka producer em thread dedicada",
            context: "O microsserviço exportador levava aproximadamente 120 ms para receber o ACK do broker do Kafka.",
            contribution: "Separação do Kafka producer em uma thread dedicada.",
            result: "Tempo médio reduzido para 16 ms, uma redução de aproximadamente 86,7%.",
            tags: ["Kafka", "Concorrência", "Desempenho"], links: [], images: []
          }
        ]
      },
      {
        id: "conhecimento", navigation: "Conhecimento", number: "04",
        kicker: "Compartilhamento de conhecimento", title: "Conhecimento que circula",
        description: "Atuação como instrutor em Immersion Days.",
        cards: [
          {
            category: "Immersion Days", title: "3 sessões de Athena",
            contribution: "Condução de três Immersion Days de Amazon Athena com foco em query otimização e melhores práticas de analytics.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:7447608080848101378", preview: "assets/img/linkedin/linkedin-athena-immersion-day.png"},
            tags: ["Amazon Athena", "Instrutoria"], links: [], images: []
          },
          {
            category: "Immersion Days", title: "QuickSight e Lake Formation",
            contribution: "Atuação como instrutor em Immersion Days com foco em visualização de dados com QuickSight e segurança com Lake Formation.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:7425670135472099330", preview: "assets/img/linkedin/linkedin-quicksight.png" },
            tags: ["QuickSight", "Lake Formation"], links: [], images: []
          }
        ]
      },
      {
        id: "desenvolvimento", navigation: "Desenvolvimento", number: "05",
        kicker: "Desenvolvimento profissional", title: "Aprendizado e evolução",
        description: "Certificações, participação na comunidade e reconhecimento técnico.",
        cards: [
          {
            category: "Certificação AWS", title: "Data Engineer Associate",
            description: "Certificação conquistada em 2026.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:7424516444299649024", preview: "assets/img/linkedin/linkedin-data-engineer.png" },
            tags: ["AWS", "Associate"], links: [], images: []
          },
          {
            category: "Certificação AWS", title: "Machine Learning Associate",
            description: "Certificação conquistada em 2026.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:7453039838141759489", preview: "assets/img/linkedin/linkedin-machine-learning.png" },
            tags: ["AWS", "Associate"], links: [], images: []
          },
          {
            category: "Certificação AWS", title: "Solutions Architect Professional",
            description: "Certificação conquistada em 2026.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:7520976323876433920", preview: "assets/img/linkedin/linkedin-solutions-architect-professional.png" },
            tags: ["AWS", "Professional"], links: [], images: []
          },
          {
            category: "Treinamento de idiomas", title: "Aulas de inglês na Gofluent",
            description: "Level achieved: Advanced (B2), Duration: 6 months, Hours completed: 120 horas de aulas interativas.",
            tags: ["Gofluent", "Inglês", "Desenvolvimento"], links: [], images: []
          },
          {
            category: "Comunidade", title: "Participação no AWS Summit",
            description: "Participação no evento em 2026.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:PLACEHOLDER_AWS_SUMMIT", preview: "assets/img/linkedin/linkedin-aws-summit.png" },
            tags: ["AWS Summit"], links: [], images: []
          },
          {
            category: "Treinamento Intel", title: "Entre os 5 primeiros",
            description: "Colocação entre os cinco primeiros na primeira disputa do treinamento com a Intel, com uma camiseta como reconhecimento.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:PLACEHOLDER_INTEL_TRAINING", preview: "assets/img/linkedin/linkedin-intel-training.png" },
            tags: ["Intel", "Top 5"], links: [], images: []
          }
        ]
      },
      {
        id: "projetos", navigation: "Projetos pessoais", number: "06",
        kicker: "Iniciativa e aplicação prática", title: "Projetos pessoais",
        description: "Projetos desenvolvidos ao longo do ano.",
        cards: [
          {
            category: "Projeto pessoal", title: "CSV Inteligente",
            description: "Ferramenta para processamento inteligente de arquivos CSV com validação e transformação de dados.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7472716091501445121", preview: "assets/img/linkedin/linkedin-cv-inteligente.png" },
            tags: ["Projeto pessoal"], links: [], images: []
          },
          {
            category: "Projeto pessoal", title: "Secrets Guardian",
            description: "Solução de gerenciamento seguro de secrets e credenciais em ambientes de desenvolvimento.",
            linkedinPost: { url: "https://www.linkedin.com/feed/update/urn:li:share:PLACEHOLDER_SECRETS_GUARDIAN", preview: "assets/img/linkedin/linkedin-secrets-guardian.png" },
            tags: ["Projeto pessoal"], links: [], images: []
          }
        ]
      }
    ]
  }
};
