export const profile = {
  name: 'Priyanka Tawale',
  role: 'Senior Frontend Developer',
  headline: 'I build thoughtful, scalable web experiences.',
  location: 'Pune, Maharashtra, India',
  email: 'priyanka.tawale025@gmail.com',
  phone: '+91 91466 46811',
  linkedin: 'https://www.linkedin.com/in/priyanka-tawale-69b5b3103/',
  github: '', // Add your public GitHub profile URL here.
  resume: '/assets/priyanka-tawale-resume.pdf',
  photo: '/assets/priyanka-tawale.jpg',
  summary:
    'Senior Frontend Developer with 7 years of experience building responsive, scalable enterprise web applications. I work across React.js, TypeScript,Javscript, Next.js, Redux, Svelte and HTML/CSS, with a strong focus on microfrontend architecture, reusable UI systems, performance, accessibility and reliable delivery.',
  availability: 'Open to the right opportunity 🚀',
}

export const experiences = [
  {
    company: 'CFARER (DNV)',
    role: 'Frontend Developer',
    period: 'Apr 2023 – Present',
    location: 'Enterprise maritime technology',
    description:
      'Develop and maintain maritime enterprise applications across compliance, crewing and master-data workflows using microfrontends and modern frontend tooling.',
    highlights: [
      'Build SMCQ compliance-management modules covering certificates, surveys, endorsements, risk assessment, SMR and work permits.',
      'Contribute to four production-grade frontend applications supporting 270+ active vessels and 5,000+ users.',
      'Develop reusable UI components and shared packages; manage state with Redux, Redux Toolkit, MobX and Svelte Stores.',
      'Helped reduce bundle size by approximately 20% and initial load time by 12% through Vite optimisation.',
      'Support 80%+ test coverage with Vitest, Jest and Cypress; automated dependency updates across three repositories with Renovate.',
    ],
    stack: ['React', 'Svelte 5', 'TypeScript', 'Redux Toolkit', 'Single-SPA', 'Vite', 'Tailwind CSS', 'Vitest', 'Cypress'],
  },
  {
    company: 'Successive Technologies Pvt. Ltd.',
    role: 'Associate Frontend Engineer',
    period: 'Oct 2021 – Apr 2023',
    location: 'Enterprise digital products',
    description:
      'Delivered reusable React and Redux features for project-management, people-management and e-commerce experiences.',
    highlights: [
      'Built React, Redux and React Spectrum features for Dentsu project and task-management products.',
      'Contributed to people and resource-management experiences handling profiles, skills and competencies for 3,000+ people.',
      'Worked on an AEM-based e-commerce website with 10,000+ products for an agency project.',
      'Helped upgrade a shared UI component library to React 18 and delivered Next.js training to 55+ frontend developers.',
    ],
    stack: ['React', 'Redux', 'AEM', 'React Spectrum', 'GraphQL', 'Styled Components', 'Storybook', 'Docker'],
  },
  {
    company: 'Zotalabs Pvt. Ltd.',
    role: 'Frontend Developer',
    period: 'May 2020 – Sep 2021',
    location: 'EdTech / Virtual learning',
    description:
      'Built responsive React interfaces and integrated third-party APIs for virtual learning platforms.',
    highlights: [
      'Developed React and Redux features for Zedprime and Eumetry virtual learning platforms.',
      'Contributed to an Amity University learning platform supporting 5,000+ students.',
      'Worked with responsive layouts, API integration and UI improvements across learning products.',
    ],
    stack: ['React', 'Redux', 'JavaScript', 'SCSS', 'Bootstrap', 'Material UI', 'REST APIs'],
  },
  {
    company: 'Logipool Infotech',
    role: 'Trainee Developer',
    period: 'Jun 2019 – Dec 2019',
    location: 'Web development',
    description: 'Built responsive web pages for a textile-industry client and supported cross-browser compatibility.',
    highlights: ['Developed pages using AngularJS, JavaScript, HTML5, CSS3, SCSS and Bootstrap.', 'Resolved UI issues and improved cross-browser presentation.'],
    stack: ['AngularJS', 'JavaScript', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap'],
  },
]

export const skills = [
  { category: 'Core frontend', items: ['React.js', 'React Hooks', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Svelte 5', 'Next.js'] },
  { category: 'State & data', items: ['Redux', 'Redux Toolkit', 'MobX', 'Context API', 'TanStack Query', 'REST APIs', 'GraphQL', 'Axios'] },
  { category: 'Architecture & UI', items: ['Microfrontends', 'Single-SPA', 'Design Systems', 'Storybook', 'Reusable Components', 'Responsive UI', 'Accessibility', 'PWA'] },
  { category: 'Quality & performance', items: ['Vitest', 'Jest', 'Cypress', 'Enzyme', 'Core Web Vitals', 'Lighthouse', 'Vite', 'Webpack'] },
  { category: 'Tools & delivery', items: ['Git', 'Azure DevOps', 'Bitbucket', 'Docker', 'CI/CD', 'Renovate', 'JIRA', 'Figma'] },
]

export const projects = [
  {
    number: '01',
    name: 'Maritime Compliance Platform',
    type: 'Enterprise web platform · Case study',
    description: 'A suite of compliance workflows for maritime operations, including certificate lifecycle, surveys, endorsements, risk assessment and work permits.',
    contribution: 'Frontend engineering across status-driven workflows, complex business validations, reusable components and REST API integrations.',
    outcome: 'Part of a production ecosystem supporting 270+ vessels.',
    tags: ['React', 'Svelte 5', 'TypeScript', 'Redux', 'Microfrontends'],
    accent: 'violet',
  },
  {
    number: '02',
    name: 'Crew & Master Data Applications',
    type: 'Enterprise applications · Case study',
    description: 'Frontend experiences for crewing, crew portal and master-data workflows, including a progressive web application.',
    contribution: 'Implemented reusable UI, state management, responsive workflows and API-driven interfaces across multiple applications.',
    outcome: 'Applications support more than 5,000 active users.',
    tags: ['React', 'Redux', 'MobX', 'Svelte', 'PWA'],
    accent: 'blue',
  },
  {
    number: '03',
    name: 'People & Project Management',
    type: 'Enterprise product · Case study',
    description: 'People, resource and project-management interfaces with profiles, skills, competencies and task workflows.',
    contribution: 'Built React and Redux features, integrated GraphQL data and contributed to shared component libraries.',
    outcome: 'Contributed to experiences managing information for 3,000+ people.',
    tags: ['React', 'Redux', 'GraphQL', 'React Spectrum', 'Storybook'],
    accent: 'pink',
  },
  {
    number: '04',
    name: 'Virtual Learning Experiences',
    type: 'Education technology · Case study',
    description: 'Responsive learning platform interfaces for students, authors and course-management workflows.',
    contribution: 'Developed React and Redux features, integrated third-party APIs and improved responsive UI.',
    outcome: 'Worked on a university learning platform supporting 5,000+ students.',
    tags: ['React', 'Redux', 'JavaScript', 'SCSS', 'Material UI'],
    accent: 'amber',
  },
]

export const education = [
  { degree: 'M.Tech, Computer Science & Engineering', institute: 'Deogiri College of Engineering · BATU', period: '2024 – 2026', result: 'CGPA 8.2' },
  { degree: 'B.E., Electronics & Telecommunication', institute: 'CSMSS College of Engineering · BAMU (University Rank- 1)', period: '2016 – 2019', result: '86.40%' },
  { degree: 'Diploma, Electronics & Telecommunication', institute: 'CSMSS College of Polytechnic · MSBTE', period: '2013 – 2016', result: '87.59%' },
]

export const certifications = [
  { title: 'InterMediate FrontEnd Secure Codig with React', issuer: 'SecureFlag', date: 'May 2024', status: 'Valid', description: 'Gained practical knowledge of secure frontend development practices, React application security, identifying common web vulnerabilities, and implementing security-conscious coding techniques to build safer and more reliable web applications.' },
  { title: '2024 Global Hackathon Winners Award', issuer: 'DNV', date: 'May 2024', status: 'Achieved', description: 'Achived DNV- GLobal Hackathon for Crewpool with AI Assited selection of Right Candidate for Open Job Vacancies.' },
  { title: 'Star Performer of the Month', issuer: 'Successive Digital', date: 'June 2022', status: 'Award',description:  'for Best performance of the Month for better and quick delivery of the project' },
]

export const highlights = [
  { value: '7 years', label: 'Frontend development' },
  { value: '270+', label: 'Vessels supported by product ecosystem' },
  { value: '5,000+', label: 'Active users supported' },
  { value: '~20%', label: 'Bundle-size reduction contribution' },
]
