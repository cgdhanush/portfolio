import personal from "../data/personal.json";

interface Prop {
  company: string;
  position: string;
  start_date: string;
  end_date: string;
  highlights: string[];
}

function Exp({ company, position, start_date, end_date, highlights }: Prop) {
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
  const experience: Prop[] = personal.experience;
  return (
    <div className="border ">
      <h1>Experience</h1>
      {experience.map((data, index) => (
        <Exp key={index} {...data} />
      ))}
    </div>
  );
}

export default Experience;
