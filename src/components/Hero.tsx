import personal from "../data/personal.json";

function Hero() {
  return (
    <section className="text-center p-10 border">
      <h1 className="text-4xl font-bold">{personal.name}</h1>

      <h2 className="text-xl mt-2">{personal.role}</h2>

      <p className="mt-4">{personal.description}</p>
    </section>
  );
}

export default Hero;
