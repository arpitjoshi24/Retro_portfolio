

export default function Contact() {
  return (
    <div className="bg-[#f5f1e6] text-black font-serif px-6 md:px-16 py-10">

      {/* TITLE (LEFT ALIGNED - NEWSPAPER STYLE) */}
      <div className="border-b border-black pb-3 mb-6">
        <h2 className="text-3xl md:text-4xl font-bold tracking-wide">
          CLASSIFIEDS
        </h2>
        <p className="italic text-sm">
          Opportunities, Listings & Contact Information
        </p>
      </div>

      {/* CLASSIFIED GRID (DENSE) */}
      <div className="grid md:grid-cols-3 gap-6 text-sm leading-relaxed">

        {/* COLUMN 1 */}
        <div>
          <h3 className="font-bold border-b border-black mb-2">
            AVAILABLE
          </h3>

          <p>
            Full Stack Developer seeking internship and full-time roles.
            Skilled in building scalable applications and solving real-world problems.
          </p>

          <p className="mt-3">
            Available for remote and on-site opportunities. Open to collaboration
            on innovative and impactful projects.
          </p>
        </div>

        {/* COLUMN 2 */}
        <div>
          <h3 className="font-bold border-b border-black mb-2">
            CONTACT
          </h3>

          <p>Email: arpitjoshi564@gmail.com</p>
          <p>Location: India</p>
         

          <p className="mt-3 italic">
            Preferred contact via email for professional inquiries.
          </p>
        </div>

        {/* COLUMN 3 */}
        <div>
          <h3 className="font-bold border-b border-black mb-2">
            NETWORK
          </h3>

          <a href="https://www.linkedin.com/in/arpit-joshi-999a58282/" className="underline cursor-pointer block">LinkedIn Profile</a>
          <a href="https://github.com/arpitjoshi24" className="underline cursor-pointer">GitHub Profile</a>
         

          <p className="mt-3">
            Explore projects, code samples, and technical work.
          </p>
        </div>

      </div>

      {/* FAKE AD STRIP (VERY IMPORTANT FOR STYLE) */}
      <div className="border-y border-black mt-8 py-3 text-center text-sm">
         <strong>Hire this developer before someone else does.</strong> Limited availability for 2026.
      </div>

      {/* FOOTER */}
      <div className="flex justify-between text-xs mt-4">
        <span>© 2026 The Arpit Times</span>
        <span>Printed Digitally • All Rights Reserved</span>
      </div>

    </div>
  );
}