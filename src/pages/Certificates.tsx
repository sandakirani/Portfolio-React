import { Trophy, Award, Calendar, ExternalLink } from "lucide-react";
import SectionHeader from "../components/SectionHeader";

const certificates = [
  {
    title: "SDG SPRINTS Challenge — Winners (BIN MATRIX)",
    issuedBy: "IEEE Sri Lanka Section SIGHT",
    date: "February 2026",
    highlight: "1st Place Winner",
    description:
      "Team V.STAY secured first place with BIN MATRIX—an AI and IoT smart waste management system advancing SDG 11 (Sustainable Cities), SDG 8 (Decent Work), SDG 3 (Good Health), and SDG 12 (Responsible Consumption).",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7423921184578400257/",
  },
  {
    title: "Smart Panel Light Transformer — Innovation Showcase",
    issuedBy: "5th International Conference on Applied & Pure Sciences (ICAPS 2024)",
    date: "Undergraduate Symposium, University of Kelaniya",
    highlight: "Conference Showcase",
    description:
      "Co-developed a sustainable IoT retrofit transforming traditional panel lights into smart, mobile- and voice-controlled systems with improved energy efficiency.",
    link: "https://www.linkedin.com/posts/vihangi-sandakirani_icaps2024-smarthome-iot-activity-7341350939166916608-UZDS",
  },
  {
    title: "C.E.O 2.0 All-Island Case Study Competition",
    issuedBy: "AIESEC in University of Kelaniya",
    date: "July 23, 2023",
    highlight: "National Case Study",
    description:
      "Competed in the national-level C.E.O 2.0 case study challenge with Team GPA 5.0, delivering structured business and technical problem-solving.",
    link: "https://www.linkedin.com/posts/vihangi-sandakirani_celebrating-my-new-certification-activity-7096329010384683009-5vbK",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-10 text-white"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Recognition"
          title="Awards &amp; Certificates"
          subtitle="Competitions, research symposium showcases, and technical milestones."
        />

        {/* Editorial Honors Ledger (Clean horizontal rows, no card boxes) */}
        <div
          className="divide-y divide-white/10 border-y border-white/10"
          data-aos="fade-up"
        >
          {certificates.map((cert, index) => (
            <article
              key={cert.title}
              className="group py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start transition-colors"
            >
              {/* Left Column: Badge & Date */}
              <div className="lg:col-span-3 flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 w-fit px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider text-amber-200 border border-amber-400/25">
                  {index === 0 ? (
                    <Trophy className="w-3.5 h-3.5 text-amber-300" />
                  ) : (
                    <Award className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  <span>{cert.highlight}</span>
                </div>
                <p className="flex items-center gap-1.5 text-stone-400 text-xs mt-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-300/70" />
                  <span>{cert.date}</span>
                </p>
              </div>

              {/* Center Column: Title, Issuer & Description */}
              <div className="lg:col-span-7">
                <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-amber-200 transition-colors leading-snug">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-amber-200/80 font-medium mt-1 mb-3">
                  {cert.issuedBy}
                </p>
                <p className="text-sm text-stone-300/90 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Right Column: Action */}
              <div className="lg:col-span-2 flex lg:justify-end items-start">
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-amber-400/60 text-xs sm:text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
