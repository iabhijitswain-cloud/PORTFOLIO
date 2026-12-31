import Logo from "./iconComponents/Logo";
import LinkedInIcon from "./iconComponents/LinkedInIcon";
import GitHubIcon from "./iconComponents/GitHubIcon";
import CallFooterIcon from "./iconComponents/CallFooterIcon";
import MailIcon from "./iconComponents/MailIcon";
import ProjectsButton from "./ProjectsButton";
import AnimatedLink from "./animatedLink/AnimatedLink";
import ContactButton from "../components/ContactButton";
import AbhijitbgSVG from "./AbhijitbgSVG";
import { ArrowRight } from "lucide-react";
import EngagementMetrics from "./EngagementMetrics";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".dipram-logo-svg path, .dipram-logo-svg text", {
        y: 100,
        opacity: 0,
        stagger: 0.05,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 20%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: containerRef },
  );

  const navLinkStyles =
    "cursor-pointer font-euclid font-medium text-lg w-full text-left text-white/80 group-hover:text-violet-400 transition-colors duration-200";

  return (
    <div
      ref={containerRef}
      className="overflow-hidden bg-[#08080C] border-t border-white/5 pt-10 lg:pt-10 min-h-screen w-full flex flex-col items-center justify-between gap-5 font-euclid text-white"
    >
      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row justify-between w-full h-auto lg:h-1/2 gap-12 lg:gap-0 px-5">
        {/* LEFT COLUMN */}
        <div className="w-full lg:w-1/4 h-full flex flex-col gap-6">
          <Logo size={200} textColor="white" />
          <div className="flex flex-col gap-3">
            <h4 className="font-bebas font-medium text-2xl text-white">About Me</h4>
            <p className="font-euclid text-base w-full lg:w-[90%] text-white/70">
              Designing product interfaces, brand systems and visual
              communication-focused on clarity, consistency and long-term
              usability.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h4 className="font-bebas font-medium text-2xl text-white">Follow Me</h4>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/abhijit-swain-970b64383/"
                target="_blank"
                rel="noreferrer"
                className="relative z-10 flex items-center justify-center w-8 h-8 hover:scale-110 transition-transform"
              >
                <LinkedInIcon color="white" width="2rem" height="2rem" />
              </a>
              <a
                href="https://github.com/iabhijitswain-cloud"
                target="_blank"
                rel="noreferrer"
                className="relative z-10 flex items-center justify-center w-8 h-8 hover:scale-110 transition-transform"
              >
                <GitHubIcon color="white" size={32} />
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT GROUP WRAPPER */}
        <div className="flex flex-col lg:flex-row gap-10 w-full lg:w-auto">
          {/* COLUMN 1: Navigation */}
          <div className="w-full lg:w-60 h-full flex flex-col gap-6">
            <h3 className="font-bebas font-medium lg:text-4xl md:text-3xl text-2xl text-white">
              Navigation Links
            </h3>
            <div className="flex flex-col gap-2 lg:gap-4">
              {/* LINK 1: Home */}
              {/* Added 'group' here so hovering the container affects both Arrow and Text */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <AnimatedLink to="/" className={navLinkStyles}>
                  Home
                </AnimatedLink>
              </div>

              {/* LINK 2: About */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <AnimatedLink to="/about" className={navLinkStyles}>
                  About
                </AnimatedLink>
              </div>

              {/* LINK 3: Services */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <AnimatedLink to="/services" className={navLinkStyles}>
                  Services
                </AnimatedLink>
              </div>

              {/* LINK 4: Projects */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <ProjectsButton className={navLinkStyles} />
              </div>

              {/* LINK 5: Contact */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <ContactButton className={navLinkStyles}>Contact</ContactButton>
              </div>

              {/* LINK 6: Resume */}
              <div className="flex gap-2 items-center group cursor-pointer">
                <ArrowRight
                  size={25}
                  strokeWidth={2}
                  className="text-white/80 group-hover:text-violet-400 group-hover:-rotate-45 transition-all duration-200"
                />
                <a
                  href="/assets/aistudio/Abhijit_Swain_Resume__1__a451b045.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className={navLinkStyles}
                >
                  Resume
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Location */}
          <div className="w-full lg:w-60 h-full flex flex-col gap-6">
            <h3 className="font-bebas font-medium lg:text-4xl md:text-3xl text-2xl text-white">
              Location
            </h3>
            <p className="font-euclid text-base text-white/70">
              Kolkata, West Bengal
            </p>
          </div>

          {/* COLUMN 3: Contact Info */}
          <div className="w-full lg:w-60 h-full flex flex-col gap-6">
            <h1 className="font-bebas font-medium lg:text-4xl md:text-3xl text-2xl text-white">
              Contact Me
            </h1>
            <div className="w-full flex flex-col gap-3">
              <div className="flex gap-3 items-center">
                <CallFooterIcon color="white" />
                <p className="text-white/70">+91 91238 81669</p>
              </div>
              <div className="flex gap-3 items-center">
                <MailIcon color="white" />
                <p className="text-white/70">iabhijit2006@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-full h-full">
        {/* Engagement Metrics */}
        <EngagementMetrics />
        {/* MIDDLE TEXT */}
        <AbhijitbgSVG
          width="full"
          height="full"
          className="dipram-logo-svg px-5 pb-5 hidden lg:block text-white/5"
        />

        {/* BOTTOM COPYRIGHT TEXT */}
        <p className="font-euclid text-xs text-center py-2 bg-black text-white/60">
          © 2026 Abhijit. All rights reserved. Unauthorized use prohibited.
        </p>
      </div>
    </div>
  );
};

export default Footer;
