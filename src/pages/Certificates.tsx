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
    highlight: "National Finalist / Participant",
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

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          data-aos="fade-up"
        >
          {certificates.map((cert, index) => (
            <article
              key={cert.title}
              className="group relative flex flex-col justify-between bg-white/[0.03] backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-400/40 hover:bg-white/[0.05] shadow-[0_12px_32px_rgba(0,0,0,0.3)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-amber-300">
                    {index === 0 ? (
                      <Trophy className="w-5 h-5" />
                    ) : (
                      <Award className="w-5 h-5" />
                    )}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-amber-400/10 text-amber-200 border border-amber-400/20">
                    {cert.highlight}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white leading-snug mb-3">
                  {cert.title}
                </h3>

                <div className="space-y-1.5 mb-4 text-xs sm:text-sm">
                  <p className="text-amber-200/90 font-medium">{cert.issuedBy}</p>
                  <p className="flex items-center gap-1.5 text-stone-400 text-xs">
                    <Calendar className="w-3.5 h-3.5 text-amber-300/70" />
                    <span>{cert.date}</span>
                  </p>
                </div>

                <p className="text-sm text-stone-300/90 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {cert.link && (
                <div className="pt-5 mt-6 border-t border-white/5">
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
