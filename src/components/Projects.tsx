import personal from "../data/personal.json";

interface Props {
  name: string;
  link: string;
  start_date: string;
  summary: string;
  highlights: string[];
}
function Project({ name, link, start_date, summary, highlights }: Props) {
  return (
    <div className="max-w-lg rounded-base border border-default">
      <h2>
        {name} <a href={link}>GitHub</a>
      </h2>

      <p>{start_date}</p>
      <p>{summary}</p>

      <ul className="list-disc space-y-2 pl-5">
        {highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>
    </div>
  );
}

function Projects() {
  const projectsData: Props[] = personal.projects;

  return (
    <>
      <h1>Projects</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {" "}
        {projectsData.map((projectData, index) => (
          <Project key={index} {...projectData} />
        ))}
      </div>
    </>
  );
}

export default Projects;
