import React from 'react';
import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { ExperienceCard } from './ExperienceCard';
import { TechLogo } from './TechLogo';
import '../styles/animations.css';
import {motion} from 'framer-motion';

const experiences = [ 
  {
    title: 'Cybersecurity Digital Talent Scholarship',
    company: 'Digital Talent Scholarship',
    period: 'Aug 2025 - Sep 2025',
    description: ['Completed intensive cybersecurity training under the Digital Talent Scholarship program by Kominfo',
  'Gained hands-on experience in threat analysis, vulnerability assessment, and fundamental security practices',
  'Demonstrated practical skills through project-based learning and received official certification from the program'],
    imageUrl: '/images/digitalent.png',
  },

  {
    title: 'Postman API Fundamentals Student Expert',
    company: 'Postman',
    period: 'Aug 2025 - Sep 2025',
    description: [    'Proficient in REST API testing: creating GET/POST/PUT/DELETE requests, handling headers, authentication, and interpreting JSON responses.',
          'Skilled in API automation & testing workflow using Postman — including environment setup, collections, and test scripting for reliable API validation.',
                     'Capable of using Postman within CI/CD or automation pipelines, ensuring APIs remain stable and function correctly across development cycles.'],
    imageUrl: '/images/post.png',
  },
  {
    title: 'Google IT Automation with Python',
    company: 'Google',
    period: 'Aug 2025 - Sep 2025',
    description: ['Gained hands-on experience in Python programming focused on automating IT tasks and workflows', 
          'Developed skills in Git, GitHub, troubleshooting, debugging, and applying automation at scale using configuration management and cloud tools.',
                    'Prepared for advanced IT roles such as IT Support Specialist or Junior Systems Administrator through practical assessments and projects.'],
    imageUrl: '/images/google.avif',
  },
  {
    title: 'Quality Assurance (QA)',
    company: 'SunberCode',
    period: 'Feb 2025 - Maret 2025',
    description: ['Comprehensive understanding of QA processes, including SDLC & STLC, test scenarios and cases, bug lifecycle, and testing principles.', 
          'Proficient in manual and automation testing, covering API testing, web automation using Cypress, mobile automation with Appium, and test management tools.',
                     'Experienced in performance testing using JMeter, along with version control (Git & GitHub), project management frameworks (Scrum), and QA best practices for real-world projects.'],
    imageUrl: '/images/sunber.webp',
  },
  {
    title: 'Committee Staff, The 6th Bioinformatics and Biodiversity Conference (BBC) 2025',
    company: 'Institute Technology Del',
    period: 'Nov 2025 - Nov 2025',
    description: ['Served as Committee Staff at BBC 2025, a hybrid international conference on “Bioinformatics for Biodiversity Sovereignty and Biotechnological Innovation”, contributing to the successful execution of the event.',
                  'Coordinated event logistics, supported communication between speakers and organizing teams, and managed documentation and attendance for both on-site and online sessions.',
                      'Strengthened teamwork, organization, and problem-solving skills in a fast-paced academic event.'],
    imageUrl: 'https://srgjo27.github.io/my-web-portofolio/static/media/Institut%20Teknologi%20Del.628d1d1ed1695f96ed50.png',
  },
  {
    title: 'Member of Visualization Division',
    company: 'IDG Commitee Program Institute Technology Del',
    period: 'Aug 2024 - Sep 2024',
    description: ['Created and managed visual content for events, including promotional materials, backdrops, and presentation slides.',
    'Collaborated with other divisions to ensure cohesive visual branding and enhance audience engagement.',
    'Developed skills in graphic design, event branding, teamwork, and time management.'],
    imageUrl: 'https://srgjo27.github.io/my-web-portofolio/static/media/Institut%20Teknologi%20Del.628d1d1ed1695f96ed50.png',
  },
  {
    title: 'Member of Web Developer',
    company: 'Del Software Development Institute Technology Del',
    period: 'Jan 2024 - Current',
   description: [
    'Developed and maintained web applications for UMKM projects.',
    'Collaborated on team projects, enhancing communication and problem-solving skills.',
    'Facilitated hands-on workshops on Arduino and IoT for practical learning.'
  ],
  imageUrl: '/images/dsd.jpg',
  }
];

const logos = [
    { src: 'https://kenantomfie.site/assets/mysql-D1fmG43W.png', label: 'MySQL' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Selenium_Logo.png', label: 'Selenium' },
  { src: '/images/cypress.png', label: 'Cypress' },
    { src: '/images/ap.png', label: 'Appium' },
 { src: 'https://img.icons8.com/color/48/000000/locust.png', label: 'Locust' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/1024px-HTML5_logo_and_wordmark.svg.png', label: 'HTML' },
  { src: 'https://1000marcas.net/wp-content/uploads/2021/02/CSS-Logo-tumb-150x150.png', label: 'CSS' },
  { src: 'https://kenantomfie.site/assets/javascript-BjiGfaT-.png', label: 'JavaScript' },
  { src: '/images/php.png', label: 'PHP' },
  { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Laravel.svg/1969px-Laravel.svg.png', label: 'Laravel' },
  { src: 'https://img.icons8.com/?size=48&id=13679&format=png', label: 'Java' },
  { src: 'https://img.icons8.com/?size=48&id=l75OEUJkPAk4&format=png', label: 'Python' },
  { src: 'https://img.icons8.com/?size=48&id=pCvIfmctRaY8&format=png', label: 'Flutter' },
  { src: 'https://img.icons8.com/?size=48&id=20906&format=png', label: 'Git' },
  { src: 'https://img.icons8.com/?size=100&id=123603&format=png&color=000000', label: 'React JS' },
  { src: 'https://img.icons8.com/?size=100&id=hsPbhkOH4FMe&format=png&color=000000', label: 'Node JS' },
  { src: 'https://img.icons8.com/?size=100&id=13444&format=png&color=000000', label: 'Arduino IDE' },
  { src: 'https://img.icons8.com/?size=100&id=T6XctcOVwqAb&format=png&color=000000', label: 'Raspberry PI' },
  { src: '/images/next.png', label: 'Next JS' },
];

const Experience = () => {
  return (
    <Section id="experience" className="bg-gray-900">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-100">Organization & Work Experience</h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-16">
          {/* Tech Logos Section */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-3 gap-12 md:mx-12">
                {logos.map((logo, index) => (
                  <TechLogo key={index} {...logo} />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Experience Cards Section */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex flex-col gap-6">
                {experiences.map((experience, index) => (
                  <ExperienceCard key={index} {...experience} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Experience;