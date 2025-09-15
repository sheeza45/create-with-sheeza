"use client";

export default function Home() {
  const projects = [
    {
      title: "Movie Explorer",
      description: "A movie gallery app built with Next.js & TailwindCSS.",
      img: "/movie1.jpg",
    },
    {
      title: "Travel Blog",
      description: "A personal travel stories website with pictures.",
      img: "/movie2.jpg",
    },
    {
      title: "Recipe Finder",
      description: "Find recipes by ingredients with images & steps.",
      img: "/movie3.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 text-gray-900">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="Profile Picture"
          className="w-32 h-32 rounded-full shadow-lg border-4 border-white mb-6"
        />
        <h1 className="text-4xl font-bold">Hi, I'm Sheeza Fatima 👋</h1>
        <p className="mt-4 text-lg max-w-2xl">
          A passionate Next.js & TailwindCSS developer who loves building
          creative and professional web apps.
        </p>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-semibold text-center mb-10">🚀 My Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-12 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-4">📬 Get In Touch</h2>
        <p className="mb-6">Feel free to reach out if you'd like to collaborate!</p>
        <a
          href="mailto:your-email@example.com"
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-gray-100"
        >
          Say Hello
        </a>
      </section>
    </div>
  );
}
