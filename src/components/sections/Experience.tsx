import Image from "next/image";
import { LuGraduationCap } from "react-icons/lu";

type Entry = {
  org: string;
  role: string;
  period: string;
  type: "Internship" | "Education";
  tint: string;
  // Optional: path to a logo you saved in public/logos, e.g. "/logos/tilil.png"
  logo?: string;
  // Optional: one line about what you did there
  note?: string;
};

const entries: Entry[] = [
  {
    org: "KCA University",
    role: "BSc Software Development (in progress)",
    period: "Finishing Dec 2027",
    type: "Education",
    tint: "#1B2A5C",
    logo: "/logos/kca.png",
  },
  {
    org: "Tilil Technologies",
    role: "Junior Software Engineer (intern)",
    period: "Oct - Dec 2024",
    type: "Internship",
    tint: "#2563EB",
    logo: "/logos/tilil.png",
  },
  {
    org: "Jacaranda Hotels Kenya",
    role: "System Administrator (intern)",
    period: "Aug 2024",
    type: "Internship",
    tint: "#2E9E4F",
    logo: "/logos/jacaranda.png",
  },
  {
    org: "Fairmont The Norfolk",
    role: "IT Intern",
    period: "Sep - Dec 2023",
    type: "Internship",
    tint: "#9A6B2F",
    logo: "/logos/fairmont.png",
  },
  {
    org: "Diploma",
    role: "3-year diploma, completed",
    period: "Completed",
    type: "Education",
    tint: "#7C3AED",
  },
];

function Mark({ entry }: { entry: Entry }) {
  const { org, tint, logo, type } = entry;
  return (
    <span
      className="flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-[0_2px_10px_rgba(0,0,0,0.06)] md:w-28"
      style={logo ? undefined : { backgroundColor: `${tint}1A` }}
    >
      {logo ? (
        <Image src={logo} alt={`${org} logo`} width={160} height={64} className="h-full w-full object-contain" />
      ) : type === "Education" ? (
        <LuGraduationCap aria-hidden="true" size={26} color={tint} />
      ) : (
        <span className="text-xl font-extrabold" style={{ color: tint }}>
          {org.charAt(0)}
        </span>
      )}
    </span>
  );
}

export default function Experience() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10 md:px-10 md:py-16">
      <h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">Experience</h2>
      <p className="mt-5 max-w-2xl text-lg leading-snug text-muted">
        Hands-on time in software and IT teams, alongside my own client projects.
      </p>

      <ol className="mt-10 space-y-4">
        {entries.map((e) => (
          <li
            key={e.org + e.period}
            className="flex items-center gap-4 rounded-3xl bg-white/70 p-4 md:p-5"
          >
            <Mark entry={e} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-lg font-semibold md:text-xl">{e.org}</h3>
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                  {e.period}
                </span>
              </div>
              <p className="text-[15px] text-muted">{e.role}</p>
              {e.note ? <p className="mt-1 text-[15px]">{e.note}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}