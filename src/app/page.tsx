import Link from "next/link";
import { Paragraph } from "@/components/entry";
import { Page } from "@/components/page";
import { contributions, entryId, experience, projects } from "@/lib/content";

const [research] = experience;

export default function Home() {
  return (
    <Page title="About me">
      <p>
        I&apos;m a senior studying computer engineering at Florida State University. I plan on pursuing a
        Master&apos;s degree in electrical engineering after graduation. Most of my time goes to robotics
        research, but I also enjoy lifting, running, and a variety of sports.
      </p>

      <h2>Research</h2>
      <Paragraph parts={research.body[0]} />
      <p>
        <Link href={`/experience/${entryId(research)}/`} className="text-link">
          See the robots walk, in simulation and on hardware
        </Link>
      </p>

      <h2>Projects</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.title}>
            <Link href={`/projects/${entryId(project)}/`} className="text-link">
              {project.title}
            </Link>
            <br />
            {project.org}
          </li>
        ))}
      </ul>

      <h2>Open Source</h2>
      <ul>
        {contributions.map((entry) => (
          <li key={entry.project}>
            <Link href="/projects/#open-source" className="text-link">
              {entry.project}
            </Link>
            {entry.changes.map((change) => (
              <span key={change.title} className="block">
                {change.title}
              </span>
            ))}
          </li>
        ))}
      </ul>
    </Page>
  );
}
