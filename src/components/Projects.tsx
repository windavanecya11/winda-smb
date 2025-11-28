import { Container } from './ui/Container';
import { Section } from './ui/Section';
import { AnimatedCard } from './ui/AnimatedCard';
import { motion } from 'framer-motion';
import { DessertIcon, Figma } from 'lucide-react';

const projects = [
  {
  title: 'GKPI Sidikalang City Chruch\nWebsite Design And Development',
  image: '/images/Sitoluama.png',
  description: 'The GKPI Sidikalang City Church website, built with Laravel, simplifies church administration and provides secure, fast access to information such as worship schedules, bulletins, galleries, finances, and staff management.',
  technologies: ['Laravel', 'PHP', 'JavaScript', 'HTML', 'CSS'],
  githubLink: 'https://github.com/windavanecya11/GKPI-Sidikalang-City-Church-Website-Design-and-Development',
},
  {
    title: 'DEVELOPMENT OF A SCHEDULE AND TASK MANAGEMENT APPLICATION FOR SMA NEGERI 1 GIRSANG SIPANGAN BOLON',
   description: 'A web-based platform for managing school schedules and assignments, helping students and teachers organize academic activities more efficiently',
    image: '/images/sahulos.png',
    technologies: ['React', 'JavaScript', 'Flutter', 'SQLite', 'Dart'],
    githubLink: 'https://github.com/windavanecya11/Proyek-Akhir-2-Web-Schedule-and-Task-Management-SMA-Negeri-1-Girsang-Sipangan-Bolon-',
  },
  {
    title: 'Smart Parking IoT Applications',
    description: 'View and monitor people around you',
    image: '/images/IoT.png',
    technologies: ['Python', 'Laravel 11', 'MySQL', 'Bootstrap'],
    githubLink: 'https://github.com/windavanecya11/Smart-Parking-IOT-Aplications',
  },
  {
    title: 'Gemastik - SayLocal',
   description: 'A web-based platform for managing school schedules and assignments, helping students and teachers organize academic activities more efficiently',
    image: '/images/gemastik.png',
    technologies: ['React', 'TypeScript', 'JavaScript', 'Tailwind'],
    Figma: 'https://github.com/windavanecya11/Proyek-Akhir-2-Web-Schedule-and-Task-Management-SMA-Negeri-1-Girsang-Sipangan-Bolon-',
    liveLink: 'https://drive.google.com/file/d/1my3PDW4LRs-CYXW_qlt7DkipufI30-Wz/view?usp=sharing'
  },
];

const Projects = () => {
  return (
    <Section id="projects" className="bg-gray-800">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-100">
            My Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <AnimatedCard key={index} {...project} />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default Projects;
