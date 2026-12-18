import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/vihangi-sandakirani",
    icon: FaLinkedinIn,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/sandakirani",
    icon: FaGithub,
    label: "GitHub",
  },
  {
    href: "https://www.instagram.com/_sandakirani_/",
    icon: FaInstagram,
    label: "Instagram",
  },
  {
    href: "https://web.facebook.com/vihangi.sandakirani.9",
    icon: FaFacebookF,
    label: "Facebook",
  },
];

export default function Footer() {
  return (
    <footer className="relative pt-16 pb-10 px-4 sm:px-6 lg:px-10 border-t border-white/10 bg-[#060608]">
      <div className="max-w-7xl mx-auto">
        {/* Collaboration CTA Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-400/10 via-white/[0.03] to-yellow-500/10 border border-white/10 p-8 sm:p-12 text-center mb-14 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-4">
            Get in Touch
          </div>

          <h2 className="font-['Playfair_Display'] font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            Let&apos;s Build Something Intelligent
          </h2>

          <p className="mt-4 text-sm sm:text-base text-stone-300/90 max-w-xl mx-auto leading-relaxed">
            Open to AI/ML engineering internships, UI/UX design collaborations,
            and innovative 3D web projects. Reach out directly on LinkedIn or
            explore my work on GitHub.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/vihangi-sandakirani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-400 hover:from-amber-200 hover:to-yellow-300 text-stone-950 font-semibold text-sm sm:text-base transition-all duration-200 shadow-[0_0_25px_rgba(251,191,36,0.28)]"
            >
              <FaLinkedinIn className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/sandakirani"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white border border-white/15 hover:border-amber-300/40 font-medium text-sm sm:text-base transition-all duration-200"
            >
              <FaGithub className="w-4 h-4" />
              <span>Explore GitHub</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-white/5">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-stone-300">
              Vihangi Sandakirani
            </p>
            <p className="text-xs text-stone-500 mt-1">
              © {new Date().getFullYear()} All rights reserved. Built with
              React, Tailwind CSS &amp; Three.js.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-stone-300 hover:text-amber-300 hover:border-amber-300/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
