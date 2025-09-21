export default function AboutPage() {
  const highlights = [
    {
      title: "Precision",
      desc: "Every project is approached with meticulous attention to detail.",
      icon: "🎯",
    },
    {
      title: "Innovation",
      desc: "We integrate creativity with the latest technologies.",
      icon: "🚀",
    },
    {
      title: "Collaboration",
      desc: "Strong communication and teamwork drive every successful project.",
      icon: "🤝",
    },
  ];

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">About Me</h2>
      <p className="text-gray-700 mb-6">
        <span className="font-semibold">IK Vision</span> is built on the
        foundation of excellence, aiming to design, develop, and deliver
        solutions that are not only functional but also inspiring.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {highlights.map((item, idx) => (
          <div
            key={idx}
            className="p-6 border rounded-lg shadow hover:shadow-xl transition duration-300 bg-white"
          >
            <h3 className="text-xl font-semibold mb-2">
              {item.icon} {item.title}
            </h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
