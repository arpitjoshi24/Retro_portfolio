

export default function ProjectsPage() {
  return (
    <div className="bg-[#f5f1e6] text-black font-serif px-6 md:px-16 py-12">

      {/* SECTION HEADER */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wide">
          PROJECT REPORTS
        </h2>
        <p className="italic text-sm mt-2">
          Selected Works & Engineering Case Studies
        </p>
        <div className="border-t-2 border-b-2 border-black w-40 mx-auto mt-4"></div>
      </div>

      {/* ================= PROJECT 1 ================= */}
      <article className="mb-14">

        {/* Top Meta */}
        <div className="flex justify-between text-xs mb-2 tracking-widest">
          <span>TECH REPORT</span>
          <span>MAY 2025</span>
        </div>

        {/* Headline */}
        <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
          TaskFlow Platform Improves Team Productivity by 25%
        </h3>

        {/* Subheadline */}
        <p className="italic mb-3">
          A scalable full-stack system enabling structured collaboration across teams.
        </p>

        <hr className="border-dashed border-black mb-4" />

        {/* Content */}
        <p className="text-justify mb-3">
          <span className="text-5xl float-left mr-2 font-bold">T</span>
          askFlow is a full-stack task management platform designed to streamline
          workflow across organizations. Supporting <strong>50+ concurrent users</strong>,
          it introduces role-based access for administrators, managers, and members,
          ensuring controlled and efficient collaboration.
        </p>

        <p className="text-justify mb-3">
          Core features include task assignment, real-time progress tracking,
          and deadline notifications, which significantly improve coordination
          and accountability within teams.
        </p>

        {/* Highlight Box */}
        <div className="border border-black bg-[#ede8d8] p-3 my-4 text-sm">
           Deployment efficiency improved by <strong>70%</strong> using Docker-based
          containerization.
        </div>

        <p className="text-sm">
          <strong>Tech:</strong> React, Node.js, MongoDB, Docker
        </p>

        <div className="flex justify-between mt-2 text-sm">
          <span className="italic">Editor’s Pick</span>
         

        </div>
      </article>

      <article className="mb-14">

        <div className="flex justify-between text-xs mb-2 tracking-widest">
          <span>DEVELOPER TOOL</span>
          <span>APR 2025</span>
        </div>

        <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
          API Master Simplifies REST API Testing Workflow
        </h3>

        <p className="italic mb-3">
          A lightweight desktop application designed to enhance developer productivity.
        </p>

        <hr className="border-dashed border-black mb-4" />

        <p className="text-justify mb-3">
          <span className="text-5xl float-left mr-2 font-bold">A</span>
          PI Master is a desktop-based tool built using Electron.js and React,
          allowing developers to efficiently test REST APIs. It supports all
          major HTTP methods including GET, POST, PUT, and DELETE.
        </p>

        <p className="text-justify mb-3">
          The application enables users to save and reuse multiple environments
          and collections, reducing repetitive setup time. Features like request
          history and reusable inputs significantly enhance debugging workflows.
        </p>

        <div className="border border-black bg-[#ede8d8] p-3 my-4 text-sm">
           Reduced API testing setup time by <strong>50%</strong> and improved
          workflow efficiency by <strong>60%</strong>.
        </div>

        <p className="text-sm">
          <strong>Tech:</strong> Electron.js, React, Node.js
        </p>

        <div className="flex justify-between mt-2 text-sm">
          <span className="italic">Highly Practical Tool</span>
        
        </div>
      </article>


      <article className="mb-14">

        <div className="flex justify-between text-xs mb-2 tracking-widest">
          <span>REAL-TIME SYSTEM</span>
          <span>JAN 2025</span>
        </div>

        <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-2">
          TypingKing Introduces Real-Time Multiplayer Typing Experience
        </h3>

        <p className="italic mb-3">
          A competitive typing platform with live performance tracking.
        </p>

        <hr className="border-dashed border-black mb-4" />

        <p className="text-justify mb-3">
          <span className="text-5xl float-left mr-2 font-bold">T</span>
          ypingKing is a real-time typing application built with React and Node.js,
          supporting both solo and multiplayer modes. Using Socket.IO, it enables
          <strong> 20+ concurrent users</strong> to compete in live typing sessions.
        </p>

        <p className="text-justify mb-3">
          The platform features real-time WPM tracking, countdown timers,
          and progress visualization, creating an engaging and competitive
          user experience.
        </p>

        <div className="border border-black bg-[#ede8d8] p-3 my-4 text-sm">
           Achieved <strong>&lt;300ms response time</strong> while supporting
          100+ daily users.
        </div>

        <p className="text-sm">
          <strong>Tech:</strong> React, Node.js, Socket.IO, MongoDB
        </p>

        <div className="flex justify-between mt-2 text-sm">
          <span className="italic">Live System</span>
          
        </div>
      </article>

    </div>
  );
}