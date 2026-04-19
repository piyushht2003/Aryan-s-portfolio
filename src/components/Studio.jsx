import React, { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";
import { Link } from "react-router-dom";

// 1. BENTO TILT COMPONENT
export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } = itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.98, .98, .98)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={`${className} transition-transform duration-300 ease-out`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

// 2. BENTO CARD COMPONENT
export const BentoCard = ({ src, title, description, isComingSoon, to }) => {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [hoverOpacity, setHoverOpacity] = useState(0);
  const hoverButtonRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!hoverButtonRef.current) return;
    const rect = hoverButtonRef.current.getBoundingClientRect();

    setCursorPosition({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  const handleMouseEnter = () => setHoverOpacity(1);
  const handleMouseLeave = () => setHoverOpacity(0);

  return (
    <div className="relative size-full">
      <video
        src={src}
        loop
        muted
        autoPlay
        className="absolute left-0 top-0 size-full object-cover object-center"
      />
      <div className="relative z-10 flex size-full flex-col justify-between p-5 text-blue-50">
        <div>
          <h1 className="bento-title special-font">{title}</h1>
          {description && (
            <p className="mt-3 max-w-64 text-xs md:text-base opacity-70">
              {description}
            </p>
          )}
          
          {to && !isComingSoon && (
            <Link to={to} className="mt-5 inline-block">
              <div
                ref={hoverButtonRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group relative flex w-fit items-center gap-2 rounded-full bg-blue-50 px-6 py-3 text-xs font-bold uppercase text-black transition-transform hover:scale-105 active:scale-95"
              >
                <div
                  className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(60px circle at ${cursorPosition.x}px ${cursorPosition.y}px, rgba(101, 111, 226, 0.4), transparent)`,
                  }}
                />
                <TiLocationArrow className="relative z-10 transition-transform group-hover:rotate-45" />
                <span className="relative z-10">Explore Project</span>
              </div>
            </Link>
          )}
        </div>

        {isComingSoon && !to && (
          <div className="border-hsla relative flex w-fit items-center gap-1 rounded-full bg-black/50 px-5 py-2 text-xs uppercase text-white/20">
            <TiLocationArrow />
            <p>In the Works</p>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. MAIN STUDIO COMPONENT
const Studio = () => {
  return (
    <section id="portfolio" className="bg-black pb-52">
      <div className="container mx-auto px-3 md:px-10">
        <div className="px-5 py-32">
          <div className="flex flex-col gap-2">
            <h2 className="font-general text-sm uppercase tracking-[0.5em] text-blue-50 opacity-70">
              Creavero Studio
            </h2>
            <p className="font-circular-web text-2xl font-semibold text-blue-50 mt-2">
              The AI-Powered Creative Playground
            </p>
            <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50 leading-relaxed">
              I’m obsessed with the intersection of traditional animation and generative AI. 
              By mixing human creativity with agentic tools, I'm building immersive worlds.
            </p>
          </div>
        </div>

        <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
          <BentoCard
            src="videos/feature-1.mp4"
            title={<>charact<b>e</b>r & creature Design</>}
            description="Building expressive characters by mixing traditional artistry with AI-driven workflows."
            to="/character-design" 
          />
        </BentoTilt>

        <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
          <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
            <BentoCard
              src="videos/feature-2.mp4"
              title={<>anim<b>at</b>ion & mo<b>t</b>ion <b>graphics</b></>}
              description="Dynamic visuals and high-energy motion design."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
            <BentoCard
              src="videos/feature-3.mp4"
              title={<>pr<b>o</b>ps a<b>sset</b>s & enviro<b>nment</b></>}
              description="Digital props and environments built to tell a story."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
            <BentoCard
              src="videos/feature-4.mp4"
              title={<>gr<b>a</b>phics</>}
              description="Graphic design with a digital edge."
              isComingSoon
            />
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
              <h1 className="bento-title special-font max-w-64 text-black">
                R<b>a</b>w Ide<b>a</b>s & Dr<b>a</b>fts.
              </h1>
              <TiLocationArrow className="m-5 scale-[5] self-end" />
            </div>
          </BentoTilt>

          <BentoTilt className="bento-tilt_2">
            <BentoCard
              src="videos/feature-5.mp4"
              title={<>automati<b>o</b>n & soci<b>a</b>l media marketing</>}
              description="Scaling your presence with data-driven social media automation."
              isComingSoon
            />
          </BentoTilt>
        </div>
      </div>
    </section>
  );
};

export default Studio;