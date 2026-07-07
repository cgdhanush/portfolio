import personal from "../data/personal.json";
function Exp({ company, position, start_date, end_date, highlights }) {
  return (
    <>
      <h1>{company}</h1>
      <h1>{position}</h1>
      <h2>
        {start_date}, {end_date}
      </h2>

      <ul>
        {highlights.map((highlight, index) => (
          <li key={index}>{highlight}</li>
        ))}
      </ul>
    </>
  );
}
function Experience() {
  const experience = personal.experience;
  return (
    <>
      <h1>Experience</h1>
      {experience.map((data, index) => (
        <Exp key={index} {...data} />
      ))}
    </>
  );
}

export default Experience;
