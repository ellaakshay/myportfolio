
const Footer = () => {
  return (
    <footer className="w-full bg-black border-t border-neutral-800 px-6 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Left: Name/Logo and Contact */}
        <div className="flex flex-col gap-6 min-w-[220px]">
          
          <div className="text-gray-300 text-base leading-relaxed">
            Full Stack Developer <br /> DevOps Enthusiast 
          </div>
          <div className="text-gray-400 text-sm select-all">ellaakshay@gmail.com</div>
        </div>
        {/* Right: Links */}
        <div className="ml-20 flex-1 grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-3 text-gray-300 text-base min-w-[220px]">
          <a href="#home" className="block hover:text-white transition-colors">Portfolio</a>
          <a href="mailto:ellaakshay@gmail.com" className="block hover:text-white transition-colors">Gmail</a>
          <a href="https://www.instagram.com/urs__akshay__23/" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors">Instagram</a>
          <a href="#about" className="block hover:text-white transition-colors">About</a>
          <a href="https://www.linkedin.com/in/ella-akshay-kumar" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors">LinkedIn</a>
          <a href="#contact" className="block hover:text-white transition-colors">Contact me</a>
          <a href="https://github.com/ellaakshay" target="_blank" rel="noopener noreferrer" className="block hover:text-white transition-colors">GitHub</a>
          <a href="mailto:ellaakshay@gmail.com?subject=Book%20a%20Call" className="block hover:text-white transition-colors">Book a call</a>
        </div>
      </div>
      {/* Big Name Footer Heading */}
      <div className="w-full mt-16">
        <h1 className="w-full text-center text-[clamp(2.5rem,10vw,7rem)] font-bold uppercase tracking-tight text-gray-700 font-gilroy select-none" style={{letterSpacing: '-0.04em', lineHeight: 1}}>
          Akshay Ella
        </h1>
      </div>
    </footer>
  );
};

export default Footer;
