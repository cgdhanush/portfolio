import personal from "../data/personal.json";

function Project({ name, link, start_date, summary, highlights }) {
  return (
    <div>
      <h2>
        {name} <a href={link}>GitHub</a>
      </h2>

      <p>{start_date}</p>
      <p>{summary}</p>

      <ul>
        {highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>
    </div>
  );
}

function Projects() {
  const projectsData = personal.projects;

  return (
    <>
      <h1>Projects</h1>

      {projectsData.map((projectData, index) => (
        <Project key={index} {...projectData} />
      ))}
    </>
  );
}

export default Projects;