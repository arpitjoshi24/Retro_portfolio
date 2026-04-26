
export default function Hero() {
  return (
    <div className="bg-[#f5f1e6] text-black font-serif px-6 md:px-16 py-8">

      {/* MASTHEAD */}
      <div className="text-center border-b border-black pb-4 mb-6">
        <h1 className="text-4xl md:text-6xl font-bold tracking-wide">
          THE ARPIT TIMES
        </h1>
        <p className="text-sm mt-1">
          April 2026 | Vol 1 | Web Edition
        </p>
      </div>

      {/* HERO CONTENT */}
      <div className="grid md:grid-cols-2 gap-6 items-start border-b border-black pb-8">

        {/* LEFT IMAGE */}
        <div>
          <img
            src="arpit1.jpg"
            alt="developer"
            className="w-full h-auto grayscale contrast-125"
          />
          <p className="text-xs mt-2 italic">
            Developer at work, 2026
          </p>
        </div>

        {/* RIGHT CONTENT */}
        <div className="md:border-l md:border-black md:pl-6">

          {/* Label */}
          <p className="text-xs tracking-widest mb-2">
            FEATURE STORY
          </p>

          {/* HEADLINE */}
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            Full Stack Developer Building Scalable and Impactful Web Solutions
          </h2>

          {/* SUBHEADLINE */}
          <p className="text-lg italic mb-4">
            Combining modern technologies with practical problem-solving to
            create efficient and user-focused digital experiences.
          </p>

          {/* INTRO PARAGRAPHS */}
          <div className="text-justify leading-relaxed text-base space-y-4">

            <p>
              <span className="text-4xl float-left mr-2 font-bold">A</span>
              rpit Joshi is a passionate full stack developer dedicated to
              building scalable, efficient, and user-centric web applications.
              With a strong foundation in both frontend and backend development,
              he focuses on delivering solutions that are not only functional
              but also optimized for real-world performance.
            </p>

            <p>
              Over time, he has worked with modern technologies such as React,
              Node.js, and database systems to develop projects that solve
              meaningful problems. His approach emphasizes clean architecture,
              maintainable code, and seamless user experiences, ensuring that
              every product he builds meets both technical and practical needs.
            </p>

            <p>
              Driven by curiosity and continuous learning, he actively explores
              new tools, frameworks, and industry practices. Whether it's
              designing intuitive interfaces or building robust backend systems,
              his goal remains consistent: to create impactful digital solutions
              that stand the test of time.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}