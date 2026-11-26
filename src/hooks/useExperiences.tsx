import { useRouter } from "next/router";
import { DEFAULT_LOCALE, type Locale } from "~/i18n/locales";

type ExperienceKey =
  | 'CodefeverLeraar'
  | 'CodefeverAssistent'
  | 'Euricom2023'
  | 'QityStage'
  | 'QityHolidayJob';

// Language-independent settings: set these once for all languages.
const important: Record<ExperienceKey, boolean> = {
  CodefeverLeraar: true,
  CodefeverAssistent: false,
  Euricom2023: true,
  QityStage: true,
  QityHolidayJob: true,
};

// Technologies used in each job, shown as tags (not translated).
const skills: Record<ExperienceKey, string[]> = {
  CodefeverLeraar: ['Python', 'HTML', 'CSS', 'JavaScript'],
  CodefeverAssistent: ['Python', 'HTML', 'CSS', 'JavaScript'],
  Euricom2023: ['Next.js', 'React', 'Node.js', 'TypeScript'],
  QityStage: ['C/C++ (embedded)', 'Python', 'Hardware testing', 'Jira'],
  QityHolidayJob: ['TypeScript', 'JavaScript', 'React', 'Atlassian Forge', 'Jira/Confluence API', 'Claude Code'],
};

// Start and end month of each job (YYYY-MM), used to sort newest first.
// Leave `end` as null for jobs that are still ongoing.
const period: Record<ExperienceKey, { start: string; end: string | null }> = {
  CodefeverLeraar: { start: '2023-09', end: null },
  CodefeverAssistent: { start: '2022-09', end: null },
  Euricom2023: { start: '2023-02', end: '2023-05' },
  QityStage: { start: '2026-02', end: '2026-05' },
  QityHolidayJob: { start: '2026-08', end: '2026-09' },
};

// Ongoing jobs first, then by end date, then by start date (newest first).
const byMostRecent = (a: ExperienceKey, b: ExperienceKey) => {
  const endA = period[a].end ?? '9999-12';
  const endB = period[b].end ?? '9999-12';
  if (endA !== endB) return endB.localeCompare(endA);
  return period[b].start.localeCompare(period[a].start);
};

interface ExperienceText {
  key: ExperienceKey;
  name: string;
  function: string;
  desc: string;
  date: string;
}

interface ExperienceItem extends ExperienceText {
  important: boolean;
  skills: string[];
}

const content: Record<Locale, ExperienceText[]> = {
  "nl-BE": [
    {
      key: 'CodefeverLeraar',
      name: 'Codefever',
      function: 'Leraar',
      desc: 'Na enkele jaren assisteren geef ik nu zelf programmeerlessen aan jongeren, met Python en webdevelopment (HTML, CSS en JavaScript). Ik bereid de lessen voor en leg technische concepten op een duidelijke en toegankelijke manier uit, aangepast aan het niveau van elke cursist.',
      date: 'September 2023 - Heden',
    },
    {
      key: 'CodefeverAssistent',
      name: 'Codefever',
      function: 'Assistent',
      desc: 'Naast mijn eigen lessen assisteer ik nog steeds bij andere lessen. Ik help cursisten individueel wanneer ze vastzitten, wat mijn vaardigheden in debuggen en geduldig uitleggen versterkt heeft.',
      date: 'September 2022 - Heden',
    },
    {
      key: 'Euricom2023',
      name: 'Euricom',
      function: 'Stagiair',
      desc: 'Tijdens mijn stage bouwde ik voor Euricom het interne project eKudo, een webapplicatie in Next.js en React met TypeScript en Node.js. Zo deed ik ervaring op met het volledige traject van een fullstack webapp, van frontend tot backend.',
      date: 'Februari 2023 - Mei 2023',
    },
    {
      key: 'QityStage',
      name: 'Qity',
      function: 'Stagiair',
      desc: 'Voor mijn opleiding Elektronica-ICT liep ik stage bij Qity, waar ik een universele kabeltester ontwikkelde. Ik schreef de embedded software in C/C++, gebruikte Python voor testscripts en testte en debugde de hardware. De planning en opvolging gebeurde in Jira.',
      date: 'Februari 2026 - Mei 2026',
    },
    {
      key: 'QityHolidayJob',
      name: 'Qity',
      function: 'Zomerjob',
      desc: 'Tijdens mijn zomerjob bij Qity werkte ik aan een Atlassian Forge app. Ik bouwde de interface in React en de logica in TypeScript/JavaScript, en koppelde de app aan Jira en Confluence via hun API\'s. Daarnaast leerde ik Claude Code inzetten in het ontwikkelproces.',
      date: 'Augustus 2026 - September 2026',
    },
  ],
  "en-GB": [
    {
      key: 'CodefeverLeraar',
      name: 'Codefever',
      function: 'Teacher',
      desc: 'After several years of assisting, I now teach my own programming classes to young people, covering Python and web development (HTML, CSS and JavaScript). I prepare the lessons and explain technical concepts in a clear, accessible way, adapted to each student\'s level.',
      date: 'September 2023 - Present',
    },
    {
      key: 'CodefeverAssistent',
      name: 'Codefever',
      function: 'Assistant',
      desc: 'Alongside my own classes, I still assist with other lessons. I help students one-on-one when they get stuck, which has strengthened my debugging skills and my ability to explain things patiently.',
      date: 'September 2022 - Present',
    },
    {
      key: 'Euricom2023',
      name: 'Euricom',
      function: 'Intern',
      desc: 'During my internship, I built eKudo, an internal web application for Euricom, using Next.js and React with TypeScript and Node.js. This gave me experience with the full process of building a full-stack web app, from frontend to backend.',
      date: 'February 2023 - May 2023',
    },
    {
      key: 'QityStage',
      name: 'Qity',
      function: 'Intern',
      desc: 'For my Electronics-ICT programme, I did an internship at Qity, where I developed a universal cable tester. I wrote the embedded software in C/C++, used Python for test scripts, and tested and debugged the hardware. Planning and follow-up were done in Jira.',
      date: 'February 2026 - May 2026',
    },
    {
      key: 'QityHolidayJob',
      name: 'Qity',
      function: 'Summer job',
      desc: 'During my summer job at Qity, I worked on an Atlassian Forge app. I built the interface in React and the logic in TypeScript/JavaScript, and connected the app to Jira and Confluence through their APIs. I also learned to use Claude Code as part of the development process.',
      date: 'August 2026 - September 2026',
    },
  ],
  fr: [
    {
      key: 'CodefeverLeraar',
      name: 'Codefever',
      function: 'Enseignant',
      desc: "Après plusieurs années comme assistant, je donne désormais moi-même des cours de programmation à des jeunes, en Python et en développement web (HTML, CSS et JavaScript). Je prépare les cours et j'explique les concepts techniques de façon claire et accessible, adaptée au niveau de chaque participant.",
      date: 'Septembre 2023 - à ce jour',
    },
    {
      key: 'CodefeverAssistent',
      name: 'Codefever',
      function: 'Assistant',
      desc: "En plus de mes propres cours, j'assiste encore à d'autres cours. J'aide les participants individuellement lorsqu'ils sont bloqués, ce qui a renforcé mes compétences en débogage et ma capacité à expliquer avec patience.",
      date: 'Septembre 2022 - à ce jour',
    },
    {
      key: 'Euricom2023',
      name: 'Euricom',
      function: 'Stagiaire',
      desc: "Durant mon stage, j'ai développé eKudo, une application web interne pour Euricom, avec Next.js et React en TypeScript et Node.js. J'ai ainsi acquis de l'expérience sur l'ensemble du développement d'une application web full-stack, du frontend au backend.",
      date: 'Février 2023 - Mai 2023',
    },
    {
      key: 'QityStage',
      name: 'Qity',
      function: 'Stagiaire',
      desc: "Pour ma formation en Électronique-ICT, j'ai effectué un stage chez Qity, où j'ai développé un testeur de câbles universel. J'ai écrit le logiciel embarqué en C/C++, utilisé Python pour les scripts de test, et testé et débogué le matériel. La planification et le suivi se faisaient dans Jira.",
      date: 'Février 2026 - Mai 2026',
    },
    {
      key: 'QityHolidayJob',
      name: 'Qity',
      function: "Job d'été",
      desc: "Durant mon job d'été chez Qity, j'ai travaillé sur une application Atlassian Forge. J'ai réalisé l'interface en React et la logique en TypeScript/JavaScript, et j'ai connecté l'application à Jira et Confluence via leurs API. J'ai aussi appris à utiliser Claude Code dans le processus de développement.",
      date: 'Août 2026 - Septembre 2026',
    },
  ],
};

export default function useExperiences() {
  const { locale } = useRouter();
  const items = content[(locale as Locale) ?? DEFAULT_LOCALE];
  return [...items]
    .sort((a, b) => byMostRecent(a.key, b.key))
    .map((item): ExperienceItem => ({
      ...item,
      important: important[item.key],
      skills: skills[item.key],
    }));
}
