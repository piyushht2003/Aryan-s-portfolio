import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import AnimatedTitle from "./AnimatedTitle";

gsap.registerPlugin(ScrollTrigger);

const FeaturedWork = () => {
  useGSAP(() => {
    const clipAnimation = gsap.timeline({
      scrollTrigger: {
        trigger: "#clip",
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
      },
    });

    clipAnimation.to(".mask-clip-path", {
      width: "100vw",
      height: "100vh",
      borderRadius: 0,
    });
  });

  return (
    <div className="min-h-screen w-screen bg-blue-50">
      <div className="relative mb-24 mt-36 flex flex-col items-center gap-5 px-5">
        {/* <p className="font-general text-sm uppercase tracking-[0.3em] md:text-[10px] text-blue-500">
          The Architect of the Realm
        </p> */}

        {/* Updated Title to focus on Featured Work */}
        <AnimatedTitle
          title="Feat<b>u</b>red Work"
          containerClass="mt-5 !text-black text-center"
        />

        {/* <div className="about-subtext max-w-lg text-center">
          <p className="text-xl font-semibold leading-relaxed text-black">
            I'm Aryan Choudhary—bridging the gap between human creativity and agentic intelligence.
          </p>
          
          <p className="mt-5 text-lg text-gray-500 leading-relaxed font-circular-web">
            I don't just draw characters; I architect visual languages. By blending traditional art with AI workflows, I build immersive worlds designed for expansion.
          </p>
        </div> */}
      </div>

      {/* Adjusted the margin-top (mt-32) so it doesn't collide with your text */}
      <div className="h-dvh w-screen mt-32 relative z-10" id="clip">
        <div className="mask-clip-path about-image shadow-2xl">
          <img
            src="img/about.webp"
            alt="Featured Work"
            className="absolute left-0 top-0 size-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export default FeaturedWork;