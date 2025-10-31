import { motion } from 'motion/react';
import { Code, Smartphone, Globe, TrendingUp, Search, Share2, Palette, Database, Cloud, Lock, Zap, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';
import '../../global.d.ts';
import SD from '../assets/Home/Hero.jpeg';
import MAD   from '../assets/Services/MAD.jpeg';
import WD   from '../assets/Services/WD.jpeg';
import SEO   from '../assets/Services/SEO.jpeg';
import SMM   from '../assets/Services/SMM.jpeg';
import Trending   from '../assets/Services/TrendingUp.jpeg';

const services = [
  {
    icon: Code,
    title: 'Software Development',
    description: 'Enterprise-grade custom software solutions engineered with cutting-edge technologies to meet your unique business requirements and scale with your growth.',
    image:SD,
     gradient: 'from-blue-600 to-cyan-500',
    features: [
      'Enterprise Software Development',
      'SaaS Applications & Platforms',
      'API Development & Integration',
      'Legacy System Modernization',
      'Cloud-Native Applications',
      'Microservices Architecture',
    ],
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver exceptional user experiences and drive engagement on iOS and Android platforms.',
    image: MAD,
      gradient: 'from-purple-600 to-pink-500',
    features: [
      'iOS & Android Native Development',
      'Cross-Platform Solutions (React Native, Flutter)',
      'UI/UX Design & Prototyping',
      'App Maintenance & Support',
      'App Store Optimization',
      'Performance Optimization',
    ],
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Modern, responsive websites and web applications that engage visitors, drive conversions, and deliver measurable business results.',
    image: WD,
      gradient: 'from-emerald-600 to-teal-500',
    features: [
      'Custom Web Applications',
      'E-commerce Solutions',
      'Content Management Systems',
      'Progressive Web Apps (PWA)',
      'Responsive & Mobile-First Design',
      'Performance & SEO Optimization',
    ],
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven strategic digital marketing services to amplify your online presence, engage your audience, and drive measurable business growth.',
    image: Trending,
        gradient: 'from-orange-600 to-red-500',
    features: [
      'SEO Optimization & Strategy',
      'Content Marketing & Creation',
      'Pay-Per-Click Advertising',
      'Email Marketing Campaigns',
      'Analytics & Performance Tracking',
      'Conversion Rate Optimization',
    ],
  },
  {
    icon: Search,
    title: 'SEO Services',
    description: 'Comprehensive SEO strategies and implementation to improve your search rankings, increase organic traffic, and maximize online visibility.',
    image: SEO,
        gradient: 'from-indigo-600 to-purple-500',
    features: [
      'Technical SEO Audits',
      'Keyword Research & Analysis',
      'On-Page Optimization',
      'Link Building Strategies',
      'Local SEO Optimization',
      'SEO Performance Reporting',
    ],
  },
  {
    icon: Share2,
    title: 'Social Media Management',
    description: 'Engaging social media strategies and management that build your brand, connect with your audience, and drive meaningful interactions.',
    image: SMM, 
    gradient: 'from-pink-600 to-rose-500',
    features: [
      'Social Media Strategy Development',
      'Content Creation & Curation',
      'Community Management',
      'Influencer Marketing',
      'Social Advertising Campaigns',
      'Analytics & Insights',
    ],
  },
];

const additionalServices = [
  { icon: Palette, title: 'UI/UX Design', description: 'Beautiful, intuitive interfaces', gradient: 'from-purple-500 to-pink-500' },
  { icon: Database, title: 'Database Design', description: 'Scalable data architecture', gradient: 'from-blue-500 to-cyan-500' },
  { icon: Cloud, title: 'Cloud Solutions', description: 'AWS, Azure, Google Cloud', gradient: 'from-emerald-500 to-teal-500' },
  { icon: Lock, title: 'Security Audits', description: 'Comprehensive security reviews', gradient: 'from-orange-500 to-red-500' },
  { icon: Zap, title: 'Performance Optimization', description: 'Speed & efficiency improvements', gradient: 'from-yellow-500 to-orange-500' },
];

export default function Services() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-6 border border-blue-100"
            >
              <Sparkles className="h-4 w-4 text-blue-600" />
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Our Services
              </span>
            </motion.div>
            
            <h1 className="mb-8 text-5xl lg:text-6xl">
              <span className="block text-gray-900">Comprehensive Digital</span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Solutions & Services
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              From software development to digital marketing, we offer a full suite of services 
              to help your business thrive in the digital age.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className={`grid lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? '' : ''
                }`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="relative rounded-3xl overflow-hidden shadow-2xl group"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-20 group-hover:opacity-30 transition-opacity duration-500`} />
                    </motion.div>
                  </div>

                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r ${service.gradient} rounded-2xl mb-8 shadow-lg`}
                    >
                      <service.icon className="h-10 w-10 text-white" />
                    </motion.div>

                    <h2 className="mb-6 text-4xl">{service.title}</h2>
                    <p className="text-gray-600 mb-8 text-lg leading-relaxed">{service.description}</p>

                    <div className="grid sm:grid-cols-2 gap-4 mb-10">
                      {service.features.map((feature, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex items-start gap-3"
                        >
                          <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{feature}</span>
                        </motion.div>
                      ))}
                    </div>

                    <a
  href="https://wa.me/447429188158?text=Hello!%20I%20want%20to%20start%20my%20project." // replace with your WhatsApp number
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="lg"
    className={`
      bg-gradient-to-r ${service.gradient} 
      hover:shadow-xl transition-all duration-300 
      group text-lg px-8 py-6 flex items-center justify-center
    `}
  >
    Get Started
    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>

                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-32 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
              Specialized Services
            </div>
            <h2 className="mb-6 text-4xl lg:text-5xl">
              <span className="block text-gray-900">Additional Expertise</span>
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                To Complete Your Stack
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 text-center h-full hover:shadow-2xl transition-all duration-500 group cursor-pointer border-2 hover:border-transparent relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    >
                      <service.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="mb-3 text-lg">{service.title}</h3>
                    <p className="text-sm text-gray-600">{service.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-white text-4xl lg:text-5xl">
              Let's Bring Your Vision to Life
            </h2>
            <p className="mb-10 text-blue-50 max-w-3xl mx-auto text-xl leading-relaxed">
              Ready to transform your business with our expert services? Get in touch for a free consultation and let's discuss your project.
            </p>
           <a
  href="https://wa.me/447429188158?text=Hello!%20I%20want%20to%20start%20my%20project." // replace with your full WhatsApp number
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="lg"
    variant="secondary"
    className="bg-white text-blue-600 hover:bg-blue-50 shadow-2xl text-lg px-10 py-6 group"
  >
    Start Your Project Today
    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
