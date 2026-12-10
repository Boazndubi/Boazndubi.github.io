import Image from "next/image";

type Project = {
  name: string;
  description: string;
  stack: string;
  image?: string;
  live?: string;
  repo?: string;
  preview?: boolean;
};

const projects: Project[] = [
  {
    name: "MiniMingle BabyWorld",
    description:
      "Baby products e-commerce platform featuring an admin dashboard, M-Pesa and card payments, and automated SMS and email notifications.",
    stack: "Next.js · Express · M-Pesa · Pesapal",
    live: "https://minimingle-store.vercel.app/",
    preview: true,
  },
  {
    name: "HardwareOS",
    description:
      "Multi-tenant hardware store SaaS with inventory, point of sale with VAT, and customer and supplier records. Built for Dashel Enterprise.",
    stack: "React · Node · Prisma · PostgreSQL",
  },
  {
    name: "Kilele Technologies",
    description:
      "Animated company website with around 25 pages for a Kenyan enterprise IT firm, driven by one data file.",
    stack: "Next.js 15 · TypeScript · Tailwind",
  },
  {
    name: "JOSKA ALTAR Church System",
    description:
      "Church management system with member records, attendance tracking and an admin dashboard.",
    stack: "React · Express · Prisma · PostgreSQL",
  },
  {
    name: "Gaming Zone Billing",
    description:
      "Session billing system for a PS5 and Xbox gaming shop, with M-Pesa payments and attendant confirmation.",
    stack: "TypeScript · Next.js · Express · M-Pesa",
  },
  {
    name: "School USSD Dashboard",
    description:
      "Redesigned admin dashboard for a school USSD service.",
    stack: "React · Dashboard Design · USSD",
  },
];

export default function Work() {
  return (
    <section>
      <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] md:text-6xl">
        Real systems for real businesses.
      </h2>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article
            key={p.name}
            className="group flex flex-col gap-4"
          >
            {/* Project Preview */}
            <div className="relative aspect-[3/2] overflow-hidden rounded-[20px] bg-[#D8D0C3]">

              {p.preview && p.live ? (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"Visit " + p.name + " website"}
                  className="group/preview block h-full w-full"
                >
                  <iframe
                    src={p.live}
                    title={p.name + " live preview"}
                    loading="lazy"
                    tabIndex={-1}
                    className="pointer-events-none absolute left-0 top-0 h-[200%] w-[200%] origin-top-left scale-50 border-0"
                  />

                  <div className="absolute inset-0 flex items-end justify-end p-4">
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-lg transition-transform duration-300 group-hover/preview:scale-105">
                      Visit Website ↗
                    </span>
                  </div>
                </a>
              ) : p.image ? (
                <a
                  href={p.live || p.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"View " + p.name}
                  className="block h-full w-full"
                >
                  <Image
                    src={p.image}
                    alt={p.name + " screenshot"}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-muted">
                  Preview coming soon
                </div>
              )}
            </div>

            {/* Project Information */}
            <h3 className="text-2xl font-semibold transition-colors duration-300 group-hover:text-[#D49A35]">
              {p.name}
            </h3>

            <p className="text-base leading-relaxed text-ink/80">
              {p.description}
            </p>

            <p className="font-mono text-xs tracking-[0.04em] text-muted">
              {p.stack}
            </p>

            {/* Project Links */}
            {(p.live || p.repo) && (
              <div className="flex gap-4 text-[15px] font-medium">
                {p.live && (
                  <a
                    href={p.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-[#D49A35]"
                  >
                    Live site ↗
                  </a>
                )}

                {p.repo && (
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 transition-colors hover:text-[#D49A35]"
                  >
                    Code ↗
                  </a>
                )}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
