gsap.registerPlugin(ScrollTrigger);

const data = {
  pt: {
    name: "Lucas Chaves",
    role: "Mobile Software Engineer | Flutter | Architecture & Design System",
    location: "São José dos Campos, São Paulo, Brasil",
    sumTitle: "Resumo",
    summary: "Engenheiro de Software Mobile com experiência em Flutter/Dart desde 2019, iOS e Android, atuando no desenvolvimento de aplicações nos setores financeiro, de pagamentos e healthtech. Trabalho com arquitetura, design systems e implementação de funcionalidades em ambientes ágeis, contribuindo para melhorias contínuas, estabilidade e qualidade do código.",
    expTitle: "Experiência",
    eduTitle: "Formação acadêmica",
    contact: {
      email: "lucas.limachaves@outlook.com",
      linkedin: "https://www.linkedin.com/in/lucas-chaves-24312391",
      location: "São José dos Campos, SP"
    },
    skills: [
      "Desenvolvimento mobile",
      "Desenvolvimento Android",
      "Desenvolvimento iOS",
      "Arquitetura / Clean Architecture",
      "Design Systems",
      "Testes unitários & integração",
      "Git / CI-CD",
      "Flutter / Dart"
    ],
    languages: ["Português (Nativo ou Bilíngue)", "Inglês (Proficiência Profissional)"],
    certifications: ["Scrum Fundamentals Certified (SFC)"],
    skillsTitle: "Competências & Idiomas",
    contactTitle: "Contato",
    linkedinLabel: "perfil",
    nav: {
      summary: "Resumo",
      experience: "Experiência",
      education: "Formação",
      skills: "Competências",
      contact: "Contato"
    },
    footer: "Feito com 2026",
    edu: [
      { title: "Fatec São José dos Campos — Análise e Desenvolvimento de Sistemas", date: "2018 - 2020" },
      { title: "Senai Santos Dumont — Técnico em Fabricação Mecânica", date: "2013 - 2014" }
    ],
    experiences: [
      {
        company: "GFT Technologies Brasil",
        title: "Software Engineer Mobile Flutter",
        date: "ago 2025 - Presente",
        location: "São Paulo, SP",
        desc: "Atuo no desenvolvimento e evolução de uma aplicação mobile no setor financeiro, voltada à gestão de conta bancária de cooperados. Trabalho com Flutter aplicando Clean Architecture em um ambiente multi-repositório, estruturando módulos e fluxos de forma desacoplada e organizada. Atuo em conjunto com a camada de Backend for Frontend (BFF), participando da definição de contratos, integração de APIs e alinhamento entre frontend e backend para atender às necessidades específicas do aplicativo mobile. Contribuo para a implementação e manutenção de componentes integrados ao Design System, garantindo consistência visual e comportamental entre funcionalidades. Atuo também na definição de fluxos financeiros, ajustes arquiteturais, organização de dependências entre repositórios e implementação de rotinas de testes unitários.",
        tech: ["Flutter","Clean Architecture","Design System","Multi-Repo","BFF","Financial Systems","Unit Tests","Git","Scrum","BLoC"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Software Engineer Mobile Flutter - Fiserv",
        date: "jul 2022 - mai 2025",
        location: "São Paulo, SP",
        desc: "Atuei no desenvolvimento e evolução de módulos internos utilizados como base para aplicativos mobile em modelo white label, aplicando Flutter em conjunto com Clean Architecture. Contribuí para a criação e manutenção de componentes reutilizáveis integrados ao Design System interno, garantindo padronização visual, comportamental e arquitetural entre projetos. Desenvolvi e dei suporte a funcionalidades como solicitação de máquina POS, link de pagamento e fluxos relacionados a demandas mandatórias, seguindo padrões técnicos definidos pela equipe de engenharia. Atuei na estruturação de camadas, definição de fluxos, ajustes arquiteturais e implementação de rotinas de testes unitários.",
        tech: ["Flutter","Clean Architecture","Design System","Azure","Unit Tests","White Label Architecture","Git","Scrum","BLoC"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Software Engineer Mobile Flutter - Projeto Interno",
        date: "abr 2022 - jul 2022",
        location: "São Paulo, SP",
        desc: "Atuei no desenvolvimento e evolução de módulos internos utilizando Flutter e Clean Architecture. Trabalhei na criação de componentes reutilizáveis, padronização de fluxos e ajustes estruturais necessários para suporte a novos produtos. Também realizei configurações e otimizações de pipelines no Azure, além de rotinas relacionadas a testes unitários e integração do código com o restante da base.",
        tech: ["Flutter","Clean Architecture","Azure","Unit Tests","Git","Scrum"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Software Engineer Mobile Flutter - Bemol Digital",
        date: "set 2021 - abr 2022",
        location: "São Paulo, SP",
        desc: "Atuei no desenvolvimento de fluxos relacionados ao Pix, incluindo operações de pagamentos instantâneos, validações de segurança, autenticação bancária e rotinas de transações em tempo real. Trabalhei com ajustes de performance, correções de comportamento e melhorias de estabilidade em funcionalidades financeiras. Participei também das discussões de discovery para levantamento de requisitos, definição de jornadas e análise técnica de novas funcionalidades ligadas ao fluxo de pagamentos.",
        tech: ["Flutter","Clean Architecture","Azure","Financial Journeys","Unit Tests"]
      },
      {
        company: "Hospital Israelita Albert Einstein",
        title: "Mobile Developer (Flutter)",
        date: "fev 2021 - set 2021",
        location: "São Paulo, SP",
        desc: "Atuei no desenvolvimento de funcionalidades para o agendamento digital de exames e vacinas, incluindo fluxos relacionados à COVID-19. Trabalhei com integrações entre o aplicativo e sistemas hospitalares, implementação de rotinas de consulta e atualização de dados, além de ajustes de interface e comportamento para suportar diferentes cenários de uso.",
        tech: ["Flutter","REST","Healthcare Systems","Git","Scrum","BLoC","Dart","Android","iOS","MultiRepo"]
      },
      {
        company: "Agrotools",
        title: "Backend Developer",
        date: "dez 2020 - fev 2021",
        location: "São José dos Campos, SP",
        desc: "Atuei no desenvolvimento e manutenção de aplicações backend em C#, com foco em integrações, performance, segurança e ajustes estruturais. Trabalhei também na criação de scripts para scraping de mapas e na inserção desses dados no banco de dados, além de rotinas relacionadas à manipulação e processamento dessas informações.",
        tech: ["C#",".NET","SQL","Web Scraping","REST APIs","Git","PostgreSQL","PostGIS"]
      },
      {
        company: "Kipstone",
        title: "Mobile Developer (Flutter)",
        date: "set 2019 - mai 2020",
        location: "São José dos Campos, SP",
        desc: "Atuei no desenvolvimento e manutenção de uma solução completa de Internet Banking multi-cliente, contemplando jornadas de Pessoa Física, Pessoa Jurídica e Conta Digital. Desenvolvi funcionalidades críticas como pagamentos, cobranças, depósitos, transferências, cartões de crédito e fluxos de onboarding. Trabalhei desde a definição arquitetural até a entrega final, garantindo segurança, conformidade regulatória e uma experiência fluida e estável para usuários de múltiplos perfis. Contribuí significativamente para a evolução contínua do app, melhorias de performance e refinamento das jornadas financeiras.",
        tech: ["Flutter","REST","Banking Systems","Clean Architecture","Git","Scrum"]
      },
      {
        company: "Fundação Cultural Cassiano Ricardo",
        title: "Web Developer Intern",
        date: "ago 2017 - jul 2019",
        location: "São José dos Campos, SP",
        desc: "Atuei na manutenção e evolução de uma plataforma Web utilizando PHP e MySQL, implementando novas funcionalidades, corrigindo falhas e dando suporte ao ciclo completo de desenvolvimento. Trabalhei também com JavaScript para aprimorar interações e comportamentos dinâmicos da aplicação, além de realizar publicações e atualizações de conteúdo diretamente em Joomla. Contribuí para documentações técnicas, melhorias estruturais e fluxos de entrega que garantiram maior estabilidade e organização ao ambiente digital da instituição.",
        tech: ["PHP","JavaScript","MySQL","Joomla","Web Systems","Git"]
      },
      {
        company: "Prefeitura Municipal de São José dos Campos",
        title: "IT Intern",
        date: "fev 2015 - out 2016",
        location: "São José dos Campos, SP",
        desc: "Atuei na manutenção completa de computadores, realizando diagnóstico, correção de falhas, formatação, instalação de sistemas e upgrades de hardware, garantindo máquinas seguras, estáveis e eficientes.",
        tech: ["Hardware","Operating Systems","Troubleshooting","Networking Basics"]
      }
    ]
  },
  en: {
    name: "Lucas Chaves",
    role: "Mobile Software Engineer | Flutter | Architecture & Design System",
    location: "São José dos Campos, São Paulo, Brazil",
    sumTitle: "Summary",
    summary: "Mobile Software Engineer with Flutter/Dart experience since 2019, iOS and Android, working on financial, payment and healthtech applications. Experienced with architecture, design systems and delivering high quality code in agile teams.",
    expTitle: "Experience",
    eduTitle: "Education",
    contact: {
      email: "lucas.limachaves@outlook.com",
      linkedin: "https://www.linkedin.com/in/lucas-chaves-24312391",
      location: "São José dos Campos, SP"
    },
    skills: ["Mobile Development","Android","iOS","Architecture","Design Systems","Unit Testing","Git","Flutter/Dart"],
    languages: ["Portuguese (Native)", "English (Professional Working)"],
    certifications: ["Scrum Fundamentals Certified (SFC)"],
    skillsTitle: "Skills & Languages",
    contactTitle: "Contact",
    linkedinLabel: "profile",
    nav: {
      summary: "Summary",
      experience: "Experience",
      education: "Education",
      skills: "Skills",
      contact: "Contact"
    },
    footer: "Made in 2026",
    edu: [
      { title: "Fatec São José dos Campos — Systems Analysis and Development", date: "2018 - 2020" },
      { title: "Senai Santos Dumont — Mechanical Manufacturing Technician", date: "2013 - 2014" }
    ],
    experiences: [
      {
        company: "GFT Technologies Brasil",
        title: "Mobile Software Engineer – Financial Project",
        date: "Aug 2025 - Present",
        location: "São Paulo, SP",
        desc: "Working on the development and enhancement of a mobile application in the financial sector, focused on cooperative banking account management. Using Flutter with Clean Architecture in a multi-repository environment, structuring modules and application flows in a decoupled and organized manner. Collaborate closely with the Backend for Frontend (BFF) layer, contributing to API contract definitions, integrations, and alignment between frontend and backend to meet mobile-specific requirements. Contribute to the implementation and maintenance of components integrated into the Design System, ensuring visual and behavioral consistency across features. Also involved in defining financial flows, architectural adjustments, dependency organization across repositories, and unit testing routines.",
        tech: ["Flutter","Clean Architecture","Design System","Multi-Repo","BFF","Financial Systems","Unit Tests","Git","Scrum","BLoC"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Mobile Software Engineer – Internal Project (Fiserv)",
        date: "Jul 2022 - May 2025",
        location: "São Paulo, SP",
        desc: "Worked on the development and enhancement of internal modules used as the foundation for mobile applications in a white-label model, applying Flutter with Clean Architecture. Contributed to the creation and maintenance of reusable components integrated into the internal Design System, ensuring visual, behavioral, and architectural consistency across projects. Developed and supported features such as POS machine request flows, payment link generation, and mandatory compliance-related functionalities. Worked on layer structuring, flow definitions, architectural adjustments, and unit testing routines.",
        tech: ["Flutter","Clean Architecture","Design System","Azure","Unit Tests","White Label Architecture","Git","Scrum","BLoC"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Mobile Software Engineer – Internal Project",
        date: "Apr 2022 - Jul 2022",
        location: "São Paulo, SP",
        desc: "Worked on the development and evolution of internal modules using Flutter and Clean Architecture. Created reusable components, standardized application flows, and performed structural adjustments to support upcoming products. Also handled Azure pipeline configurations and optimizations, along with unit testing routines and integration of code within the existing architecture.",
        tech: ["Flutter","Clean Architecture","Azure","Unit Tests","Git","Scrum"]
      },
      {
        company: "Iteris Consultoria e Software",
        title: "Mobile Software Engineer – Pix Squad (Bemol Digital)",
        date: "Sep 2021 - Apr 2022",
        location: "São Paulo, SP",
        desc: "Developed features related to Pix instant payments, including real-time transaction flows, security validation, banking authentication, and operational routines. Worked on performance adjustments, behavior fixes, and stability improvements within financial functionalities. Also participated in discovery discussions for requirements gathering, journey definition, and technical analysis of new payment-related features.",
        tech: ["Flutter","Clean Architecture","Azure","Financial Journeys","Unit Tests"]
      },
      {
        company: "Hospital Israelita Albert Einstein",
        title: "Flutter Developer – Exam & Vaccination Scheduling",
        date: "Feb 2021 - Sep 2021",
        location: "São Paulo, SP",
        desc: "Developed mobile features for digital exam and vaccination scheduling, including flows related to COVID-19. Worked on integrations between the app and hospital systems, implementing data retrieval and update routines, as well as UI and behavior adjustments to support different usage scenarios.",
        tech: ["Flutter","REST","Healthcare Systems","Git","Scrum","BLoC","Dart","Android","iOS","MultiRepo"]
      },
      {
        company: "Agrotools",
        title: "Backend Developer – C#",
        date: "Dec 2020 - Feb 2021",
        location: "São José dos Campos, SP",
        desc: "Worked on the development and maintenance of backend applications using C#, focusing on integrations, performance, security, and structural adjustments. Also developed scripts for map scraping and handled the insertion and processing of this geospatial data within the database.",
        tech: ["C#",".NET","SQL","Web Scraping","REST APIs","Git","PostgreSQL","PostGIS"]
      },
      {
        company: "Kipstone",
        title: "Flutter Mobile Developer – Multi-Client Internet Banking",
        date: "Sep 2019 - May 2020",
        location: "São José dos Campos, SP",
        desc: "Developed and maintained a complete multi-client Internet Banking application, supporting Personal, Business and Digital Account onboarding and operational flows. Implemented critical features such as payments, billing, deposits, transfers, credit cards and full customer registration journeys. Contributed from architectural planning to final delivery, ensuring regulatory compliance, security, and a smooth user experience across multiple account types. Played an important role in the continuous evolution of the app, performance improvements and refinement of financial flows.",
        tech: ["Flutter","REST","Banking Systems","Clean Architecture","Git","Scrum"]
      },
      {
        company: "Fundação Cultural Cassiano Ricardo",
        title: "Web Developer Intern",
        date: "Aug 2017 - Jul 2019",
        location: "São José dos Campos, SP",
        desc: "Maintained and enhanced a PHP/MySQL Web platform, implementing new features, bug fixes, and supporting the full development lifecycle. Worked with JavaScript to improve dynamic front-end interactions and was responsible for publishing and updating content within the Joomla CMS. Contributed to technical documentation, structural improvements, and delivery workflows, helping ensure greater stability and organization across the institution's digital environment.",
        tech: ["PHP","JavaScript","MySQL","Joomla","Web Systems","Git"]
      },
      {
        company: "São José dos Campos City Hall",
        title: "IT Technician Intern",
        date: "Feb 2015 - Oct 2016",
        location: "São José dos Campos, SP",
        desc: "Performed full workstation maintenance including diagnostics, troubleshooting, OS installation, formatting, and hardware upgrades to ensure stable and secure operations for all users.",
        tech: ["Hardware","Operating Systems","Troubleshooting","Networking Basics"]
      }
    ]
  }
};

const nameEl = document.getElementById('name');
const roleEl = document.getElementById('role');
const locationEl = document.getElementById('location');
const sumTitle = document.getElementById('sum-title');
const summaryText = document.getElementById('summary-text');
const expTitle = document.getElementById('exp-title');
const eduTitle = document.getElementById('edu-title');
const expContainer = document.getElementById('exp-container');
const eduContainer = document.getElementById('edu-container');

let currentLang = 'pt';

function setLang(lang) {
  currentLang = lang;
  const c = data[lang] || data.pt;

  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === lang);
  });

  nameEl.textContent = c.name;
  roleEl.textContent = c.role;
  locationEl.textContent = c.location;
  sumTitle.textContent = c.sumTitle;
  summaryText.textContent = c.summary;
  expTitle.textContent = c.expTitle;
  eduTitle.textContent = c.eduTitle;

  document.getElementById('skills-title').textContent = c.skillsTitle;
  document.getElementById('contact-title').textContent = c.contactTitle;

  document.querySelectorAll('.nav-links a[data-key]').forEach(a => {
    const key = a.dataset.key.replace('nav-', '');
    if (c.nav && c.nav[key]) a.textContent = c.nav[key];
  });

  document.getElementById('footer-text').textContent = c.footer;

  eduContainer.innerHTML = '';
  c.edu.forEach(e => {
    const d = document.createElement('div');
    d.className = 'card';
    d.innerHTML = '<h3>' + e.title + '</h3><div class="timeline-meta">' + e.date + '</div>';
    eduContainer.appendChild(d);
    gsap.fromTo(d, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: d, start: 'top 92%' } });
  });

  expContainer.innerHTML = '';
  c.experiences.forEach((e, i) => {
    const item = document.createElement('div');
    item.className = 'timeline-item';

    const left = document.createElement('div');
    left.className = 'timeline-date';
    left.innerHTML = '<strong>' + e.company + '</strong><br>' + e.date + '<br><span style="opacity:.8">' + e.location + '</span>';

    const right = document.createElement('div');
    right.className = 'timeline-card';
    const tags = e.tech.map(t => '<span class="tag">' + t + '</span>').join(' ');
    right.innerHTML = '<h3>' + e.title + '</h3><div class="timeline-meta">' + e.company + '</div><p>' + e.desc + '</p><div class="timeline-tags">' + tags + '</div>';

    item.appendChild(left);
    item.appendChild(right);
    expContainer.appendChild(item);

    gsap.fromTo(item, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, delay: i * 0.06, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 88%' } });
  });

  const skillsContainer = document.getElementById('skills-container');
  skillsContainer.innerHTML = '';
  c.skills.forEach(s => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = '<h3>' + s + '</h3>';
    skillsContainer.appendChild(card);
    gsap.fromTo(card, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: card, start: 'top 92%' } });
  });

  c.languages.forEach(l => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = '<h3>' + l + '</h3>';
    skillsContainer.appendChild(card);
    gsap.fromTo(card, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: card, start: 'top 92%' } });
  });

  c.certifications.forEach(cert => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = '<h3>' + cert + '</h3>';
    skillsContainer.appendChild(card);
    gsap.fromTo(card, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: card, start: 'top 92%' } });
  });

  const contactContainer = document.getElementById('contact-container');
  contactContainer.innerHTML = '';
  const ccard = document.createElement('div');
  ccard.className = 'card contact-card';
  ccard.innerHTML = '<div class="contact-row"><span class="contact-icon">📧</span><a href="mailto:' + c.contact.email + '">' + c.contact.email + '</a></div><div class="contact-row"><span class="contact-icon">🔗</span><a href="' + c.contact.linkedin + '" target="_blank">LinkedIn ' + c.linkedinLabel + '</a></div><div class="contact-row"><span class="contact-icon">📍</span>' + c.contact.location + '</div>';
  contactContainer.appendChild(ccard);
  gsap.fromTo(ccard, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, scrollTrigger: { trigger: ccard, start: 'top 92%' } });
}

document.querySelectorAll('.lang-btn').forEach(b => b.addEventListener('click', e => setLang(e.currentTarget.dataset.lang)));

const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section');

function onScroll() {
  const scrollPos = window.scrollY + window.innerHeight * 0.28;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.id;
    const link = document.querySelector('.nav-links a[href="#' + id + '"]');
    if (!link) return;
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', onScroll);

window.addEventListener('load', () => {
  gsap.from('.hero-inner h1', { y: 20, opacity: 0, duration: 0.9, ease: 'power3.out' });
  gsap.from('.hero-inner h2', { y: 12, opacity: 0, duration: 0.8, delay: 0.12 });
  gsap.from('.hero-inner p', { opacity: 0, duration: 0.8, delay: 0.22 });
  setLang('pt');
});
