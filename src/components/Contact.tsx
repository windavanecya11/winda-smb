import React from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, } from 'lucide-react';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <Section id="contact" className="bg-gray-900">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-100">Let's Connect</h2>
        </motion.div>   
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-12 sm:mt-[3em]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
           <div className="space-y-4">
  <div className="flex flex-col md:flex-column justify-between items-center">
    <div className="mb-6 md:mb-0">
      <h3 className="text-2xl font-bold text-gray-100">Portfolio</h3>
      <p className="text-gray-400 mt-2">Connect with me and feel free to reach out</p>
    </div>
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-wrap justify-center md:justify-start space-x-6 mt-6">
        {/* GitHub */}
        <a 
          href="https://github.com/windavanecya11"
          className="text-white hover:bg-black hover:scale-110 duration-300 transition-colors p-2 rounded-full" 
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={24} />
        </a>

        {/* LinkedIn */}
        <a 
          href="https://www.linkedin.com/in/winda-sembiring/"
          className="text-white hover:bg-blue-700 hover:scale-110 duration-300 transition-colors p-2 rounded-full" 
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={24} />
        </a>

        {/* Email */}
        <a 
          href="mailto:windasmb2@gmail.com"
          className="text-white hover:bg-red-500 hover:scale-110 duration-300 transition-colors p-2 rounded-full" 
        >
          <Mail size={24} />
        </a>

        {/* WhatsApp */}
        <a 
          href="https://wa.me/6281930278699"  // nomor WA kamu tanpa tanda +
          className="text-white hover:bg-green-500 hover:scale-110 duration-300 transition-colors p-2 rounded-full" 
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.52 3.48a11.99 11.99 0 0 0-17 17l-1.2 4.35 4.46-1.18a12 12 0 0 0 13.74-20.17zM12 21c-1.86 0-3.66-.5-5.2-1.43l-.37-.22-2.65.7.71-2.6-.25-.38A9.969 9.969 0 0 1 2 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.25-7.95c-.27-.13-1.6-.79-1.84-.88-.24-.09-.42-.13-.6.13-.18.26-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.55.13-.13.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.05-.34-.02-.47-.07-.13-.6-1.44-.82-1.97-.22-.53-.44-.46-.6-.46-.16 0-.35-.02-.54-.02s-.45.07-.68.33c-.23.27-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.18 1.79 2.75 4.35 3.85.61.26 1.09.41 1.46.53.61.19 1.17.16 1.61.1.49-.07 1.6-.65 1.82-1.28.22-.63.22-1.17.15-1.28-.07-.11-.27-.18-.54-.31z"/>
          </svg>
        </a>
      </div>
    </motion.div>
  </div>
</div>
          </motion.div>

          <div className="lg:ml-[10em] sm:ml-[10em] ml-[2em]">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold mb-6 text-gray-100">Contact Information</h3>
            </motion.div>  
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="text-blue-400 mr-4" size={24} />
                  <div>
                    <h4 className="font-medium text-gray-100">Email</h4>
                    <p className="text-gray-400">windasmb2@gmail.com</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <Phone className="text-blue-400 mr-4" size={24} />
                  <div>
                    <h4 className="font-medium text-gray-100">Phone</h4>
                    <p className="text-gray-400">+62 819-3027-8699</p>
                  </div>
                </div>
                
                <div className="flex items-center">
                  <MapPin className="text-blue-400 mr-4" size={24} />
                  <div>
                    <h4 className="font-medium text-gray-100">Location</h4>
                    <p className="text-gray-400">Medan, Sumatera Utara, Indonesia</p>
                  </div>
                </div>
              </div>
            </motion.div> 
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Contact;