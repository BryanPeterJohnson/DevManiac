import { motion } from 'motion/react';
import { ExternalLink, Code, Smartphone, Globe, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import '../../global.d.ts';
import SD from '../assets/Home/Hero.jpeg';
import MAD   from '../assets/Services/MAD.jpeg';
import WD   from '../assets/Services/WD.jpeg';
import SEO   from '../assets/Services/SEO.jpeg';
import SMM   from '../assets/Services/SMM.jpeg';
import Trending   from '../assets/Services/TrendingUp.jpeg';

const projects = [
  {
    title: 'E-Commerce Platform',
    category: 'Web Development',
    description: 'A comprehensive e-commerce solution with advanced inventory management and payment integration.',
    image: SD,
      tags: ['React', 'Node.js', 'MongoDB'],
    icon: Globe,
  },
  {
    title: 'Fitness Tracking App',
    category: 'Mobile App',
    description: 'A cross-platform mobile app for tracking workouts, nutrition, and health metrics.',
    image: MAD,
        tags: ['React Native', 'Firebase', 'TypeScript'],
    icon: Smartphone,
  },
  {
    title: 'Enterprise CRM System',
    category: 'Software Development',
    description: 'A custom CRM solution designed for managing customer relationships and sales pipelines.',
    image: SD,
        tags: ['Vue.js', 'Python', 'PostgreSQL'],
    icon: Code,
  },
  {
    title: 'Digital Marketing Campaign',
    category: 'Digital Marketing',
    description: 'A successful multi-channel marketing campaign that increased conversions by 300%.',
    image: Trending,
      tags: ['SEO', 'Social Media', 'Content'],
    icon: TrendingUp,
  },
  {
    title: 'Restaurant Management App',
    category: 'Mobile App',
    description: 'An all-in-one solution for restaurant operations, including ordering, inventory, and analytics.',
    image: MAD,
      tags: ['Flutter', 'AWS', 'Stripe'],
    icon: Smartphone,
  },
  {
    title: 'Real Estate Portal',
    category: 'Web Development',
    description: 'A modern property listing website with virtual tours and advanced search capabilities.',
    image: WD,
      tags: ['Next.js', 'Tailwind', 'Supabase'],
    icon: Globe,
  },
  {
    title: 'Healthcare Analytics Platform',
    category: 'Software Development',
    description: 'A data analytics platform for healthcare providers to track patient outcomes and metrics.',
    image: WD,
      tags: ['Angular', 'Django', 'MySQL'],
    icon: Code,
  },
  {
    title: 'Social Media Growth Strategy',
    category: 'Digital Marketing',
    description: 'A comprehensive social media strategy that grew follower base by 500% in 6 months.',
    image: Trending,
      tags: ['Instagram', 'TikTok', 'Analytics'],
    icon: TrendingUp,
  },
  {
    title: 'Banking Mobile App',
    category: 'Mobile App',
    description: 'A secure mobile banking application with biometric authentication and real-time transactions.',
    image: MAD,
     tags: ['Swift', 'Kotlin', 'Security'],
    icon: Smartphone,
  },
];

const categories = ['All', 'Web Development', 'Mobile App', 'Software Development', 'Digital Marketing'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-full"
            >
              Our Portfolio
            </motion.div>
            <h1 className="mb-6">Showcasing Our Best Work</h1>
            <p className="text-gray-600">
              Explore our portfolio of successful projects across web development, mobile apps, 
              software solutions, and digital marketing campaigns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <Card
                  className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative overflow-hidden aspect-video">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center"
                    >
                      <div className="text-white text-center p-6">
                        <ExternalLink className="h-8 w-8 mx-auto mb-2" />
                        <p>View Details</p>
                      </div>
                    </motion.div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg">
                        <project.icon className="h-4 w-4 text-white" />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {project.category}
                      </Badge>
                    </div>

                    <h3 className="mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                  <selectedProject.icon className="h-6 w-6 text-white" />
                </div>
                <Badge variant="secondary">{selectedProject.category}</Badge>
              </div>

              <h2 className="mb-4">{selectedProject.title}</h2>
              <p className="text-gray-600 mb-6">{selectedProject.description}</p>

              <div className="mb-6">
                <h3 className="mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t pt-6">
                <p className="text-sm text-gray-600 mb-4">
                  Interested in a similar project? Let's discuss how we can help bring your vision to life.
                </p>
                <button
                  onClick={() => {
                    setSelectedProject(null);
                    window.location.href = '/contact';
                  }}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all"
                >
                  Get Started
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-white">Want to Be Our Next Success Story?</h2>
            <p className="mb-8 text-blue-100 max-w-2xl mx-auto">
              Let's collaborate to create something amazing that will make your business stand out.
            </p>
          <a
  href="https://wa.me/447429188158?text=Hello!%20I%20want%20to%20start%20my%20project." // replace with your full phone number including country code
  target="_blank"
  rel="noopener noreferrer"
>
  <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors">
    Start Your Project
  </button>
</a>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
