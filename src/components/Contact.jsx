import React from 'react';
import AnimatedTitle from './AnimatedTitle';
import Button from './Button';

const Contact = () => {
  return (
    <section id="contact" className="h-screen w-screen bg-black overflow-hidden">
  <div className="relative flex size-full flex-col items-center justify-center py-24 text-blue-50">
    
    {/* Ambient background glows - added one more for a fuller screen look */}
    <div className="absolute -left-20 -top-40 bg-violet-700/20 blur-[100px] size-96 rounded-full z-0" />
    <div className="absolute -right-20 -bottom-40 bg-blue-500/10 blur-[100px] size-96 rounded-full z-0" />
    
    <div className="flex flex-col items-center text-center relative z-10 px-5">
      <p className="font-general text-[10px] uppercase tracking-[0.3em] opacity-60">
        Join the Expansion
      </p>

      <AnimatedTitle
        title="let&#39;s b<b>u</b>ild the <br /> next real<b>m</b> together"
        containerClass="mt-10 !text-5xl !font-black !leading-[0.9] !text-white sm:!text-[6rem]"
      />

      <div className="mt-12">
        <p className="text-lg text-blue-100/60 font-circular-web max-w-lg leading-[1.4]">
          Ready to scale your vision? Whether it's concept art, digital strategy, 
          or AI-driven automation, I'm ready to architect the future with you.
        </p>
      </div>

      <div className="mt-12 flex flex-col items-center gap-4">
        <a href="mailto:creaverostudio@gmail.com">
          <Button 
            title="Contact Me" 
            containerClass="cursor-pointer !bg-white !text-black px-10 py-4 transition-transform hover:scale-105 active:scale-95" 
          />
        </a>

        {/* Social Links */}
        <div className="mt-12 flex gap-10 text-[10px] uppercase font-general tracking-[0.2em] opacity-40">
          <a href="#" className="hover:opacity-100 hover:text-white transition-all">Instagram</a>
          <a href="https://www.linkedin.com/in/aryan-choudhary-3a8969217?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="hover:opacity-100 hover:text-white transition-all">LinkedIn</a>
          <a href="#" className="hover:opacity-100 hover:text-white transition-all">Twitter</a>
        </div>
      </div>
    </div>
  </div>
</section>
  );
};

export default Contact;