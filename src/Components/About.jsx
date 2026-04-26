

export default function About() {
  return (
    <div className="bg-[#f5f1e6] text-black font-serif px-6 md:px-16 py-10">

      <div className="grid md:grid-cols-3 gap-8 border-b border-black pb-10">

        {/* LEFT: ABOUT ARTICLE */}
        <div className="md:col-span-2 text-justify leading-relaxed space-y-4">

          <h3 className="text-2xl font-bold border-b border-black pb-2 mb-4">
            ABOUT THE DEVELOPER
          </h3>

          <p>
            <span className="text-4xl float-left mr-2 font-bold">W</span>
            ith a growing passion for technology and problem-solving, Arpit
            Joshi began his journey into the world of development with a strong
            curiosity to understand how digital systems function. What started
            as exploration soon evolved into a commitment to building meaningful
            applications that solve real-world challenges.
          </p>

          <p>
            Throughout his development journey, he has worked on multiple
            projects involving frontend interfaces, backend systems, and
            database integration. His work reflects a balance between design and
            functionality, ensuring that applications are both visually engaging
            and technically sound.
          </p>

          <p>
            Beyond coding, he believes in continuous improvement and adaptability.
            By staying updated with evolving technologies and industry trends,
            he consistently refines his approach to development. His goal is not
            just to build applications, but to create solutions that deliver
            long-term value.
          </p>

          {/* Optional Quote */}
          <blockquote className="border-l-4 border-black pl-4 italic mt-4">
            “Clean code and meaningful solutions are at the heart of every great product.”
          </blockquote>

        </div>

        {/* RIGHT: SKILLS SIDEBAR */}
        <div className="border-l border-black pl-6 space-y-6">

          <h3 className="text-xl font-bold border-b border-black pb-2">
            TECHNICAL PROFILE
          </h3>

          {/* Skills */}
          <div>
            <p className="font-semibold">Languages</p>
            <p className="text-sm">JavaScript, Python, SQL</p>
          </div>

          <div>
            <p className="font-semibold">Frontend</p>
            <p className="text-sm">React, Tailwind CSS</p>
          </div>

          <div>
            <p className="font-semibold">Backend</p>
            <p className="text-sm">Node.js, Express</p>
          </div>

          <div>
            <p className="font-semibold">Database</p>
            <p className="text-sm">PostgreSQL, MongoDB</p>
          </div>

          <div>
            <p className="font-semibold">Tools</p>
            <p className="text-sm">Git, GitHub, Postman</p>
          </div>

        </div>
      </div>
    </div>
  );
}