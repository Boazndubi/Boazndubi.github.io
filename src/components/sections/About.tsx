import type { IconType } from "react-icons";
import {
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiGit,
  SiGithub,
  SiOpenjdk,
} from "react-icons/si";
import { LuDatabase } from "react-icons/lu";

type Skill = { name: string; Icon: IconType; color: string };
type Group = { title: string; note?: string; skills: Skill[] };

const groups: Group[] = [
  {
    title: "Languages",
    skills: [
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#E5B800" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "React", Icon: SiReact, color: "#2BB5D8" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#121212" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Backend and data",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
      { name: "Prisma", Icon: SiPrisma, color: "#2D3748" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#121212" },
    ],
  },
  {
    title: "Learning next",
    skills: [
      { name: "Java", Icon: SiOpenjdk, color: "#ED8B00" },
      { name: "AL (Business Central)", Icon: LuDatabase, color: "#2E9E4F" },
    ],
  },
];

function Chip({ name, Icon, color }: Skill) {
  return (
    <li className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_2px_10px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-0.5">
      <span
        className="flex h-9 w-9 items-center justify-center rounded-full"
        style={{ backgroundColor: `${color}1A` }}
      >
        <Icon aria-hidden="true" size={20} color={color} />
      </span>
      <span className="text-[15px] font-medium">{name}</span>
    </li>
  );
}

export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-10 md:px-10 md:py-16">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">About me</h2>
      <p className="mt-5 max-w-2xl text-lg leading-snug text-muted">
        I&apos;m Boaz, an independent full-stack developer in Kiambu, Kenya. I build
        web systems for local businesses: stores, dashboards, billing and M-Pesa
        payments. I&apos;m finishing a BSc in Software Development in December 2027
        and I&apos;m open to full-time roles.
      </p>

      <div className="mt-10 space-y-8">
        {groups.map((g) => (
          <section key={g.title}>
            <h3 className="mb-3 font-mono text-xs uppercase tracking-[0.12em] text-muted">
              {g.title}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {g.skills.map((s) => (
                <Chip key={s.name} {...s} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}