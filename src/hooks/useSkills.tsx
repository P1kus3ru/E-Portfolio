import { FaPython, FaReact, FaHtml5, FaJava, FaCss3Alt, FaGitAlt, FaJs, FaNodeJs, FaSwift, FaPhp } from 'react-icons/fa';
import { SiKotlin, SiSharp, SiTypescript, SiNextdotjs, SiCplusplus, SiDotnet } from 'react-icons/si';
import { useRouter } from "next/router";
import { DEFAULT_LOCALE, type Locale } from "~/i18n/locales";

interface IconProps  {
    size?: number
  }

interface LanguageSkill {
  name: string;
  level: number;
}

interface SoftSkill {
  name: string;
  desc: string;
}

const langsContent: Record<Locale, LanguageSkill[]> = {
  "nl-BE": [
    { name: 'Nederlands', level: 90 },
    { name: 'Engels', level: 80 },
    { name: 'Frans', level: 40 },
  ],
  "en-GB": [
    { name: 'Dutch', level: 90 },
    { name: 'English', level: 80 },
    { name: 'French', level: 40 },
  ],
  fr: [
    { name: 'Néerlandais', level: 90 },
    { name: 'Anglais', level: 80 },
    { name: 'Français', level: 40 },
  ],
};

const softSkillsContent: Record<Locale, SoftSkill[]> = {
  "nl-BE": [
    {
      name: 'Communicatie & klantgerichtheid',
      desc: '3 jaar lesgeven aan Codefever, waarbij ik technische concepten helder uitleg aan cursisten.',
    },
    {
      name: 'Teamwork',
      desc: 'Teamprojecten aan HoGent voor Fluvius en Delaware, en Rummikub samen met drie medestudenten.',
    },
    {
      name: 'Leergierig',
      desc: 'Twee opleidingen (Toegepaste informatica en Elektronica-ICT) en nieuwe tools zoals Claude Code tijdens mijn zomerjob bij Qity.',
    },
  ],
  "en-GB": [
    {
      name: 'Communication & client focus',
      desc: '3 years teaching at Codefever, explaining technical concepts clearly to students.',
    },
    {
      name: 'Teamwork',
      desc: 'Team projects at HoGent for Fluvius and Delaware, and Rummikub together with three fellow students.',
    },
    {
      name: 'Eager to learn',
      desc: 'Two degrees (Applied Computer Science and Electronics-ICT), and new tools such as Claude Code during my summer job at Qity.',
    },
  ],
  fr: [
    {
      name: 'Communication & sens du client',
      desc: "3 ans d'enseignement chez Codefever, où j'explique des concepts techniques de façon claire aux participants.",
    },
    {
      name: "Travail d'équipe",
      desc: "Projets d'équipe à la HoGent pour Fluvius et Delaware, et Rummikub avec trois autres étudiants.",
    },
    {
      name: "Envie d'apprendre",
      desc: "Deux formations (Informatique appliquée et Électronique-ICT), et de nouveaux outils comme Claude Code pendant mon job d'été chez Qity.",
    },
  ],
};

export default function useSkills() {
    const { locale } = useRouter();
    const langs = langsContent[(locale as Locale) ?? DEFAULT_LOCALE];
    const softSkills = softSkillsContent[(locale as Locale) ?? DEFAULT_LOCALE];
    const proglangs = [
        {
          name: 'React',
          Icon: ({size}:IconProps) => <FaReact size={size}/>,
        },
        {
          name: 'HTML5',
          Icon: ({size}:IconProps) => <FaHtml5 size={size}/>,
        },
        {
          name: 'JavaScript',
          Icon: ({size}:IconProps) => <FaJs size={size}/>,
        },
        {
          name: 'NodeJs',
          Icon: ({size}:IconProps) => <FaNodeJs size={size}/>,
        },
        {
          name: 'Java',
          Icon: ({size}:IconProps) => <FaJava size={size}/>,
        },
        {
          name: 'CSS3',
          Icon: ({size}:IconProps) => <FaCss3Alt size={size}/>,
        },
        {
          name: 'Git',
          Icon: ({size}:IconProps) => <FaGitAlt size={size}/>,
        },
        {
          name: 'Python',
          Icon: ({size}:IconProps) => <FaPython size={size}/>,
        },
        {
          name: 'Swift',
          Icon: ({size}:IconProps) => <FaSwift size={size}/>,
        },
        {
          name: 'Kotlin',
          Icon: ({size}:IconProps) => <SiKotlin size={size}/>,
        },
        {
          name: 'C#',
          Icon: ({size}:IconProps) => <SiSharp size={size}/>,
        },
        {
          name: 'PHP',
          Icon: ({size}:IconProps) => <FaPhp size={size}/>,
        },
        {
          name: 'TypeScript',
          Icon: ({size}:IconProps) => <SiTypescript size={size}/>,
        },
        {
          name: 'Next.js',
          Icon: ({size}:IconProps) => <SiNextdotjs size={size}/>,
        },
        {
          name: 'C/C++',
          Icon: ({size}:IconProps) => <SiCplusplus size={size}/>,
        },
        {
          name: '.NET / Blazor',
          Icon: ({size}:IconProps) => <SiDotnet size={size}/>,
        },
    ];
    return {langs, proglangs, softSkills}
}