export default function PortfolioPage() {
  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "A scalable online store with seamless checkout and payment flows.",
      icon: "🛒",
    },
    {
      title: "Portfolio Showcase",
      desc: "A modern personal portfolio built with clean UI and interactivity.",
      icon: "📸",
    },
    {
      title: "Business Dashboard",
      desc: "Data-driven dashboard enabling insights and monitoring in real time.",
      icon: "📊",
    },
    {
      title: "Learning Hub",
      desc: "Interactive platform that transforms education into engagement.",
      icon: "📚",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Portfolio</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition duration-300 bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">
              {project.icon} {project.title}
            </h3>
            <p className="text-gray-600">{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
