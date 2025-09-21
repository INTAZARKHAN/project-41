export default function ServicesPage() {
  const services = [
    {
      title: "Web Development",
      desc: "Efficient and adaptive applications tailored for peak performance.",
      icon: "⚡",
    },
    {
      title: "UI/UX Design",
      desc: "Elegant, intuitive, and user-centered digital experiences.",
      icon: "🎨",
    },
    {
      title: "Cloud Solutions",
      desc: "Reliable, scalable, and secure deployment strategies.",
      icon: "☁️",
    },
    {
      title: "Consulting",
      desc: "Guidance that transforms ideas into tangible solutions.",
      icon: "💡",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Services</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition duration-300 bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">
              {service.icon} {service.title}
            </h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
