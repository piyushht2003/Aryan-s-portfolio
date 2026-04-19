import { useState, useRef } from "react";
import { TiLocationArrow } from "react-icons/ti";

export const BentoTilt = ({ children, className = "" }) => {
  const [transformStyle, setTransformStyle] = useState("");
  const itemRef = useRef(null);

  const handleMouseMove = (event) => {
    if (!itemRef.current) return;

    const { left, top, width, height } =
      itemRef.current.getBoundingClientRect();

    const relativeX = (event.clientX - left) / width;
    const relativeY = (event.clientY - top) / height;

    const tiltX = (relativeY - 0.5) * 5;
    const tiltY = (relativeX - 0.5) * -5;

    const newTransform = `perspective(700px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(.95, .95, .95)`;
    setTransformStyle(newTransform);
  };

  const handleMouseLeave = () => {
    setTransformStyle("");
  };

  return (
    <div
      ref={itemRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
    >
      {children}
    </div>
  );
};

export const BentoCard = ({ src, title, description, isComingSoon }) => {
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
            <p className="mt-3 max-w-64 text-xs md:text-base">{description}</p>
          )}
        </div>

        {isComingSoon && (
          <div
            ref={hoverButtonRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="border-hsla relative flex w-fit cursor-pointer items-center gap-1 overflow-hidden rounded-full bg-black px-5 py-2 text-xs uppercase text-white/20"
          >
            {/* Radial gradient hover effect */}
            <div
              className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
              style={{
                opacity: hoverOpacity,
                background: `radial-gradient(100px circle at ${cursorPosition.x}px ${cursorPosition.y}px, #656fe288, #00000026)`,
              }}
            />
            <TiLocationArrow className="relative z-20" />
            <p className="relative z-20">In the Works</p>
          </div>
        )}
      </div>
    </div>
  );
};

const Features = () => (
  <section id="portfolio" className="bg-black pb-52">
    <div className="container mx-auto px-3 md:px-10">
      <div className="px-5 py-32">
        <div className="flex flex-col gap-2">
          {/* Company / Studio Name Heading */}
          <h2 className="font-general text-sm uppercase tracking-[0.5em] text-blue-50 opacity-70">
            Creavero Studio
          </h2>

          {/* Main Hook */}
          <p className="font-circular-web text-2xl font-semibold text-blue-50 mt-2">
            The AI-Powered Creative Playground
          </p>

          {/* Description */}
          <p className="max-w-md font-circular-web text-lg text-blue-50 opacity-50 leading-relaxed">
            I’m obsessed with the intersection of traditional animation and generative AI. 
            By mixing human creativity with agentic tools, I'm building faster, 
            smoother, and more immersive worlds that weren't possible yesterday.
          </p>
        </div>
      </div>

      <BentoTilt className="border-hsla relative mb-7 h-96 w-full overflow-hidden rounded-md md:h-[65vh]">
      <BentoCard 
        src="videos/feature-1.mp4"
        title={
          <>
            charact<b>e</b>r & creature Design
          </>
        }
        description="Building expressive characters by mixing traditional artistry with AI-driven workflows. Moving pixels with purpose."
        isComingSoon
        />
      </BentoTilt>

      <div className="grid h-[135vh] w-full grid-cols-2 grid-rows-3 gap-7">
        <BentoTilt className="bento-tilt_1 row-span-1 md:col-span-1 md:row-span-2">
          <BentoCard
            src="videos/feature-2.mp4"
            title={
              <>
                anim<b>at</b>ion & mo<b>t</b>ion <b>graphics</b> 
              </>
            }
            description="Dynamic visuals and high-energy motion design. Turning concepts into moving stories."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 row-span-1 ms-32 md:col-span-1 md:ms-0">
          <BentoCard
            src="videos/feature-3.mp4"
            title={
              <>
                pr<b>o</b>ps a<b>sset</b>s & enviro<b>nment</b> 
              </>
            }
            description="Digital props and environments built to tell a story. Because every detail matters."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_1 me-14 md:col-span-1 md:me-0">
          <BentoCard
            src="videos/feature-4.mp4"
            title={
              <>
                gr<b>a</b>phics
              </>
            }
            description="Graphic design with a digital edge. Turning your vision into powerful, eye-catching graphics."
            isComingSoon
          />
        </BentoTilt>

        <BentoTilt className="bento-tilt_2">
          <div className="flex size-full flex-col justify-between bg-violet-300 p-5">
            <h1 className="bento-title special-font max-w-64 text-black">
              R<b>a</b>w Ide<b>a</b>s & Dr<b>a</b>fts.
            </h1>
            <p className="mt-3 max-w-64 text-sm text-black opacity-80">
              Where the polish ends and the brainstorming begins. A peek into the messy side of creation.
            </p>

            <TiLocationArrow className="m-5 scale-[5] self-end" />
          </div>
        </BentoTilt>
            <BentoCard
              src="videos/feature-5.mp4" // You'll need to create or find a suitable video for this card!
              title={
                <>
                  automati<b>o</b>n & soci<b>a</b>l media marketing
                </>
              }
              description="Scaling your presence with data-driven social media automation. Smart workflows that deliver real results."
              isComingSoon
            />
          {/* <BentoTilt className="bento-tilt_2">
            <video
              src="videos/feature-5.mp4"
              loop
              muted
              autoPlay
              className="size-full object-cover object-center"
            />
          </BentoTilt> */}
      </div>
    </div>
  </section>
);

export default Features;
