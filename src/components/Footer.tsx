import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import logoImage from 'figma:asset/6a1b5f2e743fce11cc9a7e158d75ece58dc6d890.png';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Portfolio', path: '/portfolio' },
    { label: 'Contact', path: '/contact' },
  ];

  const services = [
    'Software Development',
    'Mobile App Development',
    'Website Development',
    'Digital Marketing',
    'SEO Services',
    'Social Media Management',
  ];

const contactInfo = [
  { icon: Mail, text: 'devmaniac@gmail.com', link: 'mailto:devmaniac@gmail.com' },
  { icon: Phone, text: '+44 7429 188158', link: 'tel:+447429188158' },
  { icon: Phone, text: '03191154307', link: 'tel:+923191154307' },
];

const socialLinks = [ { icon: Facebook, link: '#', label: 'Facebook' }, 
  { icon: Twitter, link: '#', label: 'Twitter' }, 
  { icon: Linkedin, link: '#', label: 'LinkedIn' }, 
  { icon: Instagram, link: '#', label: 'Instagram' }, ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <img src={logoImage} alt="DevManiac" className="h-12 w-auto" />
            </Link>
            <p className="mb-6 text-gray-400">
              Transforming ideas into powerful digital solutions. Your trusted partner for 
              software development, mobile apps, and digital marketing.
            </p>
          <div className="flex gap-3"> {socialLinks.map((social, index) => (
             <motion.a key={index} href={social.link}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
               className="w-10 h-10 bg-gray-800 hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 rounded-lg flex items-center justify-center transition-all" 
               aria-label={social.label} > 
            <social.icon className="h-5 w-5" />
             </motion.a> ))}
              </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {link.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to="/services"
                    className="text-gray-400 hover:text-white transition-colors inline-flex items-center group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">
                      {service}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="mb-6 text-white">Stay Connected</h3>
            <div className="space-y-4 mb-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3"
                >
                  <info.icon className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-gray-400 hover:text-white transition-colors text-sm"
                    >
                      {info.text}
                    </a>
                  ) : (
                    <span className="text-gray-400 text-sm">{info.text}</span>
                  )}
                </motion.div>
              ))}
            </div>

            <div>
              <h4 className="mb-3 text-white text-sm">Subscribe to Newsletter</h4>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-500"
                />
                <Button
                  size="icon"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 flex-shrink-0"
                >
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {new Date().getFullYear()} DevManiac. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy" className="text-gray-400 hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-gray-400 hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
