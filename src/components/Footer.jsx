import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";

const socialLinks = [
  { href: "https://discord.com", icon: <FaDiscord /> },
  { href: "https://twitter.com", icon: <FaTwitter /> },
  { href: "https://youtube.com", icon: <FaYoutube /> },
  { href: "https://medium.com", icon: <FaMedium /> },
];

const Footer = () => {
  return (
    <footer className="w-screen bg-black py-8 text-white border-t border-white/10">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:flex-row">
        
        {/* Branding / Copyright */}
        <div className="flex flex-col items-center md:items-start">
          <p className="text-sm font-light font-general uppercase tracking-[0.2em]">
            © Aryan Choudhary 2026
          </p>
          <p className="text-[10px] font-general uppercase tracking-widest opacity-40 mt-1">
            Architect of the Realm
          </p>
        </div>

        {/* Social Links with the high-end animation */}
        <div className="flex justify-center gap-6 md:justify-start">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 transition-all duration-300 ease-in-out hover:text-white hover:scale-125"
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Legal Links */}
        <div className="flex gap-8 font-general text-[10px] uppercase tracking-widest opacity-40">
          <a
            href="#privacy-policy"
            className="transition-opacity hover:opacity-100 hover:underline underline-offset-4"
          >
            Privacy Policy
          </a>
          <a
            href="#terms"
            className="transition-opacity hover:opacity-100 hover:underline underline-offset-4"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;