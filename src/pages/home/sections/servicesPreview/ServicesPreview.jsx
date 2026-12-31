import React from "react";
import FlowingMenu from "../../../../components/FlowingMenu";
import ProjectsButton from "../../../../components/ProjectsButton";
import LearnMore from "../../../../components/LearnMore";

import "./servicesPreview.css";

const ServicesPreview = () => {
  const demoItems = [
    {
      link: "/services",
      text: "Product Interface Design",
      image: "/assets/aistudio/image_a6d146a0.png",
    },
    {
      link: "/services",
      text: "Visual Design & Creative Exploration",
      image: "/assets/aistudio/image_88f74822.png",
    },
    {
      link: "/services",
      text: "Digital Marketing & Product Creatives",
      image: "/assets/aistudio/image_43c13195.png",
    },
    {
      link: "/services",
      text: "Portfolio & Personal Website Development",
      image: "/assets/aistudio/image_64f0707a.png",
    },
    {
      link: "/services",
      text: "Website & UI Iteration Support",
      image: "/assets/aistudio/image_29791067.png",
    },
    {
      link: "/services",
      text: "End-to-End Design Support",
      image: "/assets/aistudio/image_735676a3.png",
    },
  ];
  return (
    <div className="lg:h-[80vh] md:[120vh] h-screen w-full mt-50 flex flex-col gap-12 bg-[#05050A]">
      <div className="flex flex-col">
        <h1 className="font-bebas text-white text-center text-8xl">SERVICES</h1>
        <p className="font-euclid text-white/80 text-base text-center w-[70%] mx-auto mt-5">
          I offer a combination of design and creative front-end development services focused on building visually strong and interactive digital experiences. From UI/UX and brand systems to motion-driven front-end development, each project is approached with the goal of improving clarity, engagement, and long-term usability.
        </p>
      </div>

      <div id="flowing-menu" className="border-y border-white/5">
        <FlowingMenu
          link="/services"
          items={demoItems}
          speed={10}
          textColor="#ffffff"
          bgColor="transparent"
          marqueeBgColor="#6366F1"
          marqueeTextColor="#ffffff"
          borderColor="rgba(255, 255, 255, 0.08)"
          fontClass="font-euclid"
          textSize="text-lg md:text-2xl lg:text-3xl px-4 leading-tight"
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center w-full sm:w-auto px-6">
        <LearnMore
          to={"/services"}
          className="hover:bg-gradient-to-r hover:from-violet-600 hover:to-indigo-600 hover:text-white cursor-pointer duration-300 font-euclid font-medium text-black text-lg md:text-xl lg:text-3xl bg-white rounded-full px-8 py-2 lg:px-12 text-center w-full sm:w-auto hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] border border-transparent"
        />

        <ProjectsButton
          className="cursor-pointer duration-300 bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 font-euclid font-medium uppercase text-lg md:text-xl lg:text-3xl rounded-full px-8 py-2.5 lg:px-12 text-center w-full sm:w-auto"
        />
      </div>
    </div>
  );
};

export default ServicesPreview;
