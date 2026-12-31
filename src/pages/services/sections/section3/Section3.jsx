import React, { useRef, useState, useEffect } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";

/* ---------------- Reusable Scroll Animation Hook ---------------- */

const useScrollAnimation = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.15, once: false });

  const lastScrollY = useRef(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setDirection(current > lastScrollY.current ? 1 : -1);
      lastScrollY.current = current;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
        staggerDirection: direction,
      },
    },
  };

  const item = {
    hidden: (dir) => ({
      opacity: 0,
      filter: "blur(10px)",
      y: dir === 1 ? 30 : -30,
    }),
    show: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return { ref, inView, container, item, direction };
};

// Shared text content rendered either above a sticky service image or standalone
const ServiceTextContent = ({ service, item, direction, indexLabel }) => (
  <div className="flex flex-col items-center gap-5 lg:gap-7 w-full">
    {indexLabel && (
      <motion.span
        variants={item}
        custom={direction}
        className="font-euclid text-xs md:text-sm tracking-[0.25em] uppercase text-violet-300/90"
      >
        {indexLabel}
      </motion.span>
    )}

    <motion.h2
      variants={item}
      custom={direction}
      // Font: text-4xl (mobile) -> text-6xl (tablet) -> text-7xl (desktop)
      className="font-bebas text-4xl md:text-6xl lg:text-7xl text-white text-center leading-none"
    >
      {service.heading}
    </motion.h2>

    {service.subHeading && (
      <motion.h3
        variants={item}
        custom={direction}
        className="font-euclid font-medium text-violet-400 text-xl md:text-2xl lg:text-3xl text-center"
      >
        {service.subHeading}
      </motion.h3>
    )}

    {service.text1 && (
      <motion.p
        variants={item}
        custom={direction}
        // Font: text-base (mobile) -> text-xl (tablet) -> text-2xl (desktop)
        className="font-euclid text-white/95 text-base md:text-xl lg:text-2xl text-center max-w-4xl leading-relaxed"
      >
        {service.text1}
      </motion.p>
    )}

    {service.paragraphs &&
      service.paragraphs.map((paragraph, i) => (
        <motion.p
          key={`p-${i}`}
          variants={item}
          custom={direction}
          className="font-euclid text-white/95 text-lg md:text-xl lg:text-2xl text-center max-w-4xl leading-relaxed"
        >
          {paragraph}
        </motion.p>
      ))}

    {service.subHeading1 && (
      <motion.h3
        variants={item}
        custom={direction}
        // Font: text-2xl (mobile) -> text-3xl/4xl (desktop)
        className="font-euclid font-medium text-white text-xl md:text-3xl lg:text-4xl mt-2 lg:mt-4 text-center"
      >
        {service.subHeading1}
      </motion.h3>
    )}

    {service.textList && service.textList.length > 0 && (
      <div className="flex flex-col items-center gap-2 text-center">
        {service.textList.map((elem, i) => (
          <motion.p
            key={i}
            variants={item}
            custom={direction}
            className="font-euclid text-white/90 text-sm md:text-lg lg:text-xl"
          >
            • {elem}
          </motion.p>
        ))}
      </div>
    )}

    {service.subHeading2 && (
      <motion.h3
        variants={item}
        custom={direction}
        className="font-euclid font-medium text-white text-xl md:text-3xl lg:text-4xl mt-2 lg:mt-4 text-center"
      >
        {service.subHeading2}
      </motion.h3>
    )}

    {service.text2 && (
      <motion.p
        variants={item}
        custom={direction}
        className="font-euclid text-white/95 text-base md:text-xl lg:text-2xl text-center max-w-4xl leading-relaxed"
      >
        {service.text2}
      </motion.p>
    )}
  </div>
);

// Single service item: sticky picture pinned behind while its writings scroll above it
const ServiceItem = ({ service, index, totalWithImages }) => {
  const { ref: animRef, inView, container, item, direction } = useScrollAnimation();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0.93, 1, 1, 0.94]
  );
  const imageOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.82, 1],
    [0.25, 1, 1, 0.3]
  );
  const scrimOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.36, 0.66, 0.85],
    [0.16, 0.46, 0.46, 0.2]
  );

  if (!service.image) {
    return (
      <section className="relative z-10 w-full bg-[#05050A] pt-16 lg:pt-28 pb-32 lg:pb-48">
        <motion.div
          ref={animRef}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="flex flex-col items-center gap-10 lg:gap-16 px-5 lg:px-0"
        >
          <ServiceTextContent service={service} item={item} direction={direction} />
          <motion.div
            variants={item}
            custom={direction}
            className="w-[90%] lg:w-[70%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-4 lg:mt-6"
          />
        </motion.div>
      </section>
    );
  }

  const indexLabel = `${String(index + 1).padStart(2, "0")} / ${String(
    totalWithImages
  ).padStart(2, "0")}`;

  return (
    <section ref={sectionRef} className="relative w-full">
      {/* Sticky background image pinned while the service text scrolls over it */}
      <div className="sticky top-0 z-0 h-screen w-full flex items-center justify-center px-4 md:px-10 lg:px-16 pointer-events-none">
        <motion.div
          style={{ scale: imageScale, opacity: imageOpacity }}
          className="relative w-full max-w-6xl h-[60vh] md:h-[72vh] lg:h-[80vh] rounded-3xl overflow-hidden border border-white/12 bg-[#080812] shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
        >
          {/* Ambient blurred backdrop so varying aspect ratios fill the frame gracefully */}
          <img
            src={service.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35"
          />

          {/* Main uncropped service showcase image */}
          <img
            src={service.image}
            alt={service.imageAlt || service.heading}
            className="relative z-10 w-full h-full object-contain p-2 md:p-4"
          />

          {/* Subtle scroll-reactive scrim for legibility as text glides over */}
          <motion.div
            style={{ opacity: scrimOpacity }}
            className="absolute inset-0 z-20 bg-[#05050A]"
          />

          {/* Soft vignette */}
          <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#05050A]/65 via-transparent to-[#05050A]/35" />
        </motion.div>
      </div>

      {/* Foreground text layer that scrolls directly above the sticky picture */}
      <div className="relative z-10 flex flex-col items-center -mt-[35vh] md:-mt-[42vh] pb-[22vh] md:pb-[26vh] px-4 md:px-8">
        <motion.div
          ref={animRef}
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="w-full max-w-4xl rounded-3xl bg-[#05050A]/72 backdrop-blur-md border border-white/12 px-6 py-10 md:px-12 md:py-14 shadow-[0_24px_80px_rgba(0,0,0,0.72)]"
        >
          <ServiceTextContent
            service={service}
            item={item}
            direction={direction}
            indexLabel={indexLabel}
          />
        </motion.div>

        <div className="w-[90%] lg:w-[70%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-14 lg:mt-20" />
      </div>
    </section>
  );
};

/* ---------------- Para (Animated) ---------------- */

const Para = ({ servicesText }) => {
  const totalWithImages = servicesText.filter((s) => Boolean(s.image)).length;

  return (
    <div className="flex flex-col gap-8 lg:gap-14 w-full">
      {servicesText.map((service, index) => (
        <ServiceItem
          key={service.heading}
          service={service}
          index={index}
          totalWithImages={totalWithImages}
        />
      ))}
    </div>
  );
};


/* ---------------- Section3 ---------------- */

const Section3 = () => {
  const servicesText = [
    {
      heading: "Product Interface Design",
      image: "/assets/aistudio/image_a6d146a0.png",
      imageAlt: "StudyOS web application UI/UX case study interface showcase",
      text1:
        "I create and refine web interfaces for digital products, focusing on clear layouts, intuitive navigation, and practical user experiences. Through project-based development, I explore how interface design and product functionality work together to make applications easier to understand and use.",
      subHeading1: "What this includes",
      textList: [
        "Web interface design and layout structuring",
        "User-friendly navigation and interaction flows",
        "UI refinement and visual consistency",
        "Interface development aligned with product functionality",
      ],
      subHeading2: "Outcome",
      text2:
        "Clear, functional, and visually consistent interfaces that help users navigate digital products with ease.",
    },
    {
      heading: "Visual Design & Creative Exploration",
      image: "/assets/aistudio/image_88f74822.png",
      imageAlt: "Brand identity grid showing typography, logos, and color systems",
      text1:
        "I explore visual styles, layouts, typography, and color combinations to create engaging digital experiences. My approach combines design experimentation, AI-assisted workflows, and iterative refinement to develop clean and consistent visual presentations.",
      subHeading1: "What this includes",
      textList: [
        "Layout and visual composition",
        "Typography and color exploration",
        "Website styling and visual refinement",
        "Creative experimentation with AI-assisted tools",
      ],
      subHeading2: "Outcome",
      text2:
        "Visually engaging digital experiences with a clear structure, consistent styling, and a thoughtful presentation.",
    },
    {
      heading: "Digital Marketing & Product Creatives",
      image: "/assets/aistudio/image_43c13195.png",
      imageAlt: "Luxury bag social media promotional creative and Instagram mockup",
      text1:
        "I create digital visual content and product presentations that help websites and online stores communicate their offerings clearly. My focus is on combining attractive visuals, straightforward messaging, and consistent presentation to support digital engagement.",
      subHeading1: "What this includes",
      textList: [
        "Social media promotional creatives",
        "Product presentation and visual content",
        "Website banners and promotional layouts",
        "AI-assisted creative exploration and refinement",
      ],
      subHeading2: "Outcome",
      text2:
        "Engaging digital content that presents products clearly and supports online brand visibility.",
    },
    {
      heading: "Portfolio & Personal Website Development",
      image: "/assets/aistudio/image_64f0707a.png",
      imageAlt: "Dark-mode personal developer portfolio website design showcase",
      text1:
        "I build and refine personal and project-based websites that showcase ideas, skills, and digital work. My focus is on creating structured, responsive web experiences with clear navigation, engaging visuals, and practical functionality through hands-on and AI-assisted development.",
      subHeading1: "What this includes",
      textList: [
        "Personal portfolio website development",
        "Website layout and content structuring",
        "UI refinement and responsive design exploration",
        "AI-assisted development and feature improvement",
      ],
      subHeading2: "Outcome",
      text2:
        "A professional online presence that presents projects, skills, and ideas through a clear and engaging digital experience.",
    },
    {
      heading: "Website & UI Iteration Support",
      image: "/assets/aistudio/image_29791067.png",
      imageAlt: "DevFlow responsive laptop and mobile dashboard interface showcase",
      text1:
        "I improve existing web interfaces and digital experiences through iterative design and development. My approach focuses on refining layouts, enhancing usability, resolving interface issues, and adapting features to evolving project requirements.",
      subHeading1: "What this includes",
      textList: [
        "Website layout and interface refinement",
        "Iterative feature improvements",
        "UI consistency and usability enhancements",
        "AI-assisted development and debugging",
      ],
      subHeading2: "Outcome",
      text2:
        "Improved digital experiences with clearer interfaces, refined functionality, and a more consistent user experience.",
    },
    {
      heading: "End-to-End Design Support",
      image: "/assets/aistudio/image_735676a3.png",
      imageAlt:
        "Team collaborating around UI wireframes and sticky notes on a whiteboard",
      text1:
        "I improve existing web interfaces and digital experiences through iterative design and development. My approach focuses on refining layouts, enhancing usability, resolving interface issues, and adapting features to evolving project requirements.",
      subHeading1: "What this includes",
      textList: [
        "Website layout and interface refinement",
        "Iterative feature improvements",
        "UI consistency and usability enhancements",
        "AI-assisted development and debugging",
      ],
      subHeading2: "Outcome",
      text2:
        "Improved digital experiences with clearer interfaces, refined functionality, and a more consistent user experience.",
    },
    {
      heading: "Portfolio Introduction",
      subHeading: "AI-Assisted Web Developer | Product UI/UX Enthusiast",
      paragraphs: [
        "I build and refine interactive web applications and digital experiences using modern web technologies and AI-assisted development workflows. My work combines frontend development, interface design, and practical problem-solving to turn ideas into functional digital products.",
        "Through hands-on projects, I continue developing my skills in web development, application functionality, UI refinement, and AI-powered workflows while focusing on creating clear, engaging, and user-friendly experiences.",
      ],
    },
  ];

  return (
    <div className="w-full pt-12 lg:pt-20 flex flex-col">
      <Para servicesText={servicesText} />
    </div>
  );
};

export default Section3;