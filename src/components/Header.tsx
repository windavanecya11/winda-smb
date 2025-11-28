import React from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';
import { Container } from './ui/Container';
import { motion } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative top-0 right-0 z-50 transition-all duration-300`}
    >
      <header className="fixed w-full bg-gray-900/80 backdrop-blur-sm z-50 border-b border-gray-800">
        <Container>
          <div className="flex justify-between items-center py-4">
            <a href="#home" className="text-2xl font-bold text-gray-100">Winda Vanecya Sembiring</a>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors">Home</a>
              <a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors">About</a>
              <a href="#experience" className="text-gray-300 hover:text-blue-400 transition-colors">Experience</a>
              <a href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors">Projects</a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
  <a 
    href="https://github.com/windavanecya11" 
    className="text-gray-300 hover:text-white hover:bg-black hover:scale-110 duration-300 transition-colors p-2 rounded-full"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Github size={20} />
  </a>

  <a 
    href="https://www.linkedin.com/in/winda-sembiring/" 
    className="text-gray-300 hover:text-white hover:bg-blue-700 hover:scale-110 duration-300 transition-colors p-2 rounded-full"
    target="_blank"
    rel="noopener noreferrer"
  >
    <Linkedin size={20} />
  </a>

  <a 
    href="mailto:windasmb2@gmail.com" 
    className="text-gray-300 hover:text-white hover:bg-red-500 hover:scale-110 duration-300 transition-colors p-2 rounded-full"
  >
    <Mail size={20} />
  </a>

  {/* WhatsApp */}
  <a 
    href="https://wa.me/6281930278699" 
    className="text-gray-300 hover:text-white hover:bg-green-500 hover:scale-110 duration-300 transition-colors p-2 rounded-full"
    target="_blank"
    rel="noopener noreferrer"
  >
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.52 3.48a11.99 11.99 0 0 0-17 17l-1.2 4.35 4.46-1.18a12 12 0 0 0 13.74-20.17zM12 21c-1.86 0-3.66-.5-5.2-1.43l-.37-.22-2.65.7.71-2.6-.25-.38A9.969 9.969 0 0 1 2 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.25-7.95c-.27-.13-1.6-.79-1.84-.88-.24-.09-.42-.13-.6.13-.18.26-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.13-.6-1.44-.82-1.97-.22-.53-.44-.46-.6-.46-.16 0-.35-.02-.54-.02s-.45.07-.68.33c-.23.27-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.18 1.79 2.75 4.35 3.85.61.26 1.09.41 1.46.53.61.19 1.17.16 1.61.1.49-.07 1.6-.65 1.82-1.28.22-.63.22-1.17.15-1.28-.07-.11-.27-.18-.54-.31z"/>
    </svg>
  </a>
</div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-gray-900 border-t border-gray-800">
              <nav className="flex flex-col p-4">
                <a href="#home" className="py-2 text-gray-300 hover:text-blue-400">Home</a>
                <a href="#about" className="py-2 text-gray-300 hover:text-blue-400">About</a>
                <a href="#experience" className="py-2 text-gray-300 hover:text-blue-400">Experience</a>
                <a href="#projects" className="py-2 text-gray-300 hover:text-blue-400">Projects</a>
                <a href="#contact" className="py-2 text-gray-300 hover:text-blue-400">Contact</a>
              </nav>
            </div>
          )}
        </Container>
      </header>
    </motion.nav>
  );
};

export default Header;