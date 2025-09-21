export default function HomePage() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center text-center md:text-left">
      <div>
        <h1 className="text-4xl font-extrabold leading-snug">
          I am <span className="text-blue-500">Intazar Khan</span>
        </h1>
        <p className="mt-4 text-gray-700 text-lg">
          Delivering modern, scalable, and impactful digital solutions that
          empower businesses and individuals alike.
        </p>
      </div>
      <div className="flex justify-center">
        <img
          src="/khan.jpg"
          alt="Exercising"
          className="rounded-xl shadow-lg w-80 hover:scale-105 transition-transform duration-300"
        />
      </div>
    </section>
  );
}
