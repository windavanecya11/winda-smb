import React from 'react';
import { ShieldCheck, Workflow, ClipboardCheck, Globe, Smartphone, Database } from 'lucide-react';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import {motion} from 'framer-motion';

const About = () => {
  return (
    <Section id="about" className="bg-gray-950/80">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-100 mb-12">
            About Me
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* IMAGE */}
          <motion.div
            initial={{ zoom: 0 }}
            whileInView={{ zoom: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-2xl mx-auto">
              <img 
                src="/images/wins.png"
                alt="Winda Vanecya Sembiring"
                className="w-full h-auto rounded-lg shadow-lg object-contain aspect-[4/3]"
              />
              <div className="absolute inset-0 rounded-lg bg-gray-950/20"></div>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="space-y-6">

              {/* DESCRIPTION */}
              <p className="text-gray-300 text-lg text-justify">
  A fifth semester Information Technology student at Del Institute of 
  Technology with a strong passion for Software Quality Assurance. My main 
  career focus is on ensuring software quality through manual testing, 
  automation, and systematic QA processes. I am adaptable, detail-oriented, 
  and eager to learn, supported by hands on experience from academic projects 
  and organizational activities that strengthened my problem-solving, 
  teamwork, and communication skills.

  In addition to QA, I also have experience in Front-End Development, enabling 
  me to understand software behavior from both the user interface and quality 
  perspectives. I aim to continue growing and contributing to the development 
  of reliable, user-centered, and sustainable technology solutions.
</p>


              {/* SKILLS (6 items) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
  {[
    { 
      icon: ShieldCheck, 
      title: 'Software Testing', 
      desc: 'Ensuring software quality through manual and automated testing' 
    },
    { 
      icon: Workflow, 
      title: 'Test Automation', 
      desc: 'Building stable and efficient automated tests using Cypress, Katalon, and Appium' 
    },
    { 
      icon: ClipboardCheck, 
      title: 'QA Engineering', 
      desc: 'Delivering end-to-end quality processes, from test planning to defect tracking' 
    },

    { 
      icon: Globe, 
      title: 'Web Development', 
      desc: 'Full-stack development with modern technologies' 
    },
    { 
      icon: Smartphone, 
      title: 'UI/UX Design', 
      desc: 'Creating beautiful and intuitive interfaces' 
    },
    { 
      icon: Database, 
      title: 'Web Solutions', 
      desc: 'End-to-end web application solutions' 
    },

  ].map((item, index) => (
    <div 
      key={index} 
      className="relative flex items-start group transform hover:scale-105 transition-transform duration-300"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="relative p-3 bg-blue-500/20 rounded-lg">
        <item.icon className="text-blue-400" size={36} />
      </div>

      <div className="relative ml-4 flex-1">
        <h3 className="text-xl font-semibold text-gray-100">{item.title}</h3>
        <p className="text-gray-400">{item.desc}</p>
      </div>
    </div>
  ))}
</div>
            </div>
          </motion.div>

        </div>
      </Container>
    </Section>
  );
};

export default About;
