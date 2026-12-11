import Elias, { type EliasBook } from '@/components/ui/elias-author-hero';
import { personalInfo } from '../data/portfolioData';

const FEATURED_BOOKS: EliasBook[] = [
  {
    label: 'Featured Project',
    title: 'WhatsApp Automation',
    coverLines: ['WhatsApp', 'Automation'],
    topics: ['Web App', 'AI Agents', 'Python'],
    art: 'sunrise',
    colors: { cover: '#F4EDE4', type: '#231F20', spine: '#DDD1C3' },
    chapter: 'Case Study 01',
    chapterTitle: 'AI Messaging Engine',
    text: 'Built a real-time WhatsApp Business web platform with automated campaign workflows, smart AI replies, and live delivery analytics.'
  },
  {
    label: 'AI Architecture',
    title: 'RAG Knowledge Bot',
    coverLines: ['RAG', 'Knowledge', 'Assistant'],
    topics: ['LLM', 'FastAPI', 'Vector DB'],
    art: 'lamp',
    colors: { cover: '#E8EDF2', type: '#1A2430', spine: '#CED7E2' },
    chapter: 'Case Study 02',
    chapterTitle: 'Grounded Retrieval',
    text: 'Engineered a document intelligence pipeline combining semantic embeddings, hybrid search, and citation-backed streaming responses.'
  },
  {
    label: 'Mobile Craft',
    title: 'Flutter Commerce',
    coverLines: ['Flutter', 'Mobile', 'Suite'],
    topics: ['Flutter', 'Dart', 'RDS PostgreSQL'],
    art: 'path',
    colors: { cover: '#EDE9F6', type: '#241B3A', spine: '#D8D0EB' },
    chapter: 'Case Study 03',
    chapterTitle: 'Cross-Platform Speed',
    text: 'Designed and shipped a responsive mobile commerce experience with offline sync, smooth 60fps transitions, and secure checkout.'
  },
  {
    label: 'Cloud & DevOps',
    title: 'Cloud Pipeline',
    coverLines: ['Cloud', 'DevOps', 'Systems'],
    topics: ['AWS', 'Docker', 'CI/CD'],
    art: 'days',
    colors: { cover: '#E9F0EA', type: '#1C2A21', spine: '#CFE0D2' },
    chapter: 'Case Study 04',
    chapterTitle: 'Zero-Downtime Scale',
    text: 'Automated containerized deployments on AWS with health checks, structured observability, and resilient API gateway routing.'
  }
];

export default function Hero() {
  return (
    <section id="home" aria-label="Hero">
      <Elias
        brand={{ name: 'Senthilkumar', href: '#home' }}
        navLinks={{
          left: [
            { label: 'About', href: '#about' },
            { label: 'Skills', href: '#skills' }
          ],
          right: [
            { label: 'Experience', href: '#experience' },
            { label: 'Projects', href: '#projects' }
          ]
        }}
        navCta={{
          label: 'Resume',
          href: personalInfo.resumeUrl,
          download: 'SENTHILKUMAR S - Full Stack AI Engineer.pdf'
        }}
        navStatus={{ label: 'Available', detail: 'India' }}
        name={{ first: personalInfo.nameFirst, last: personalInfo.nameLast }}
        intro={{
          roles: ['Full Stack', 'AI Engineer'],
          headline: ['Building smart apps,', 'shipped to scale.'],
          description:
            'Modern web, mobile, and LLM-powered products crafted with clean architecture.'
        }}
        portrait={{
          src: '/assets/hero_cutout.png',
          alt: 'Senthilkumar — Full Stack & AI Engineer',
          width: 1086,
          height: 1448
        }}
        books={FEATURED_BOOKS}
        bookCard={{
          href: '#projects',
          open: 'Read Brief',
          close: 'Close',
          folio: 'Selected Work'
        }}
        letter={{
          eyebrow: 'Note from Senthil',
          greeting: 'Dear visitor,',
          stamp: 'Verified',
          postmark: 'Salem',
          seal: 'SK',
          sealing: 'Sealed with craft',
          counter: 'Note',
          messages: [
            'Every product I build starts with a real problem, clean architecture, and attention to the smallest interaction.',
            'From enterprise HRMS, trust, and digital gold platforms to WhatsApp Business automation, I ship full-stack web apps built to scale.',
            'I craft cross-platform Flutter apps and RAG-powered AI assistants with Ollama that turn complex documents into instant answers.',
            'Whether you need a web platform, a mobile app, or custom AI automation, let us turn your next idea into production software.'
          ]
        }}
        socialLinks={[
          { label: 'GitHub', href: personalInfo.githubUrl },
          { label: 'LinkedIn', href: personalInfo.linkedinUrl },
          { label: 'Email', href: `mailto:${personalInfo.email}` }
        ]}
      />
    </section>
  );
}
