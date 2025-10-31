import { motion } from 'motion/react';
import { ArrowRight, Code, Smartphone, Globe, TrendingUp, Zap, Shield, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Link } from 'react-router-dom';
import { ImageWithFallback } from './figma/ImageWithFallback';
import '../../global.d.ts';
import Hero from '../assets/Home/Hero.jpeg';
import Sarah from '../assets/Reviews/Sarah.jpeg';
import Michael from '../assets/Reviews/Michael.jpeg';
import Emily from '../assets/Reviews/Emily.jpeg';


const services = [
  {
    icon: Code,
    title: 'Software Development',
    description: 'Enterprise-grade custom software solutions built with cutting-edge technologies',
    gradient: 'from-blue-600 via-blue-500 to-cyan-500',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android',
    gradient: 'from-purple-600 via-purple-500 to-pink-500',
  },
  {
    icon: Globe,
    title: 'Website Development',
    description: 'Modern, responsive websites that drive conversions and engagement',
    gradient: 'from-emerald-600 via-teal-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven strategies to amplify your online presence and ROI',
    gradient: 'from-orange-600 via-red-500 to-pink-500',
  },
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart Inc.',
    company: 'Fortune 500',
    content: 'DevManiac delivered an exceptional product that exceeded all expectations. Their technical expertise and professionalism are unmatched.',
    rating: 5,
    avatar: Sarah,
  },
  {
    name: 'Michael Chen',
    role: 'Founder, AppVenture',
    company: 'Series B Startup',
    content: 'Working with DevManiac was transformative for our business. They brought our vision to life with precision and creativity.',
    rating: 5,
    avatar: Michael,
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director, GrowthCo',
    company: 'Enterprise',
    content: 'The results speak for themselves. Our digital presence has grown exponentially thanks to their innovative strategies.',
    rating: 5,
    avatar: Emily,
  },
];

const stats = [
  { value: '500+', label: 'Projects Delivered', icon: Award },
  { value: '98%', label: 'Client Satisfaction', icon: Sparkles },
  { value: '50+', label: 'Industry Awards', icon: Award },
  { value: '24/7', label: 'Support Available', icon: Shield },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg mb-6 border border-blue-100"
              >
                <Sparkles className="h-4 w-4 text-blue-600" />
                <span className="text-sm bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Award-Winning Digital Solutions
                </span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 text-5xl lg:text-6xl xl:text-7xl leading-tight"
              >
                <span className="block text-gray-900">Transform Your</span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Digital Vision
                </span>
                <span className="block text-gray-900">Into Reality</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mb-8 text-xl text-gray-600 leading-relaxed max-w-2xl"
              >
                We craft innovative software solutions, mobile apps, and digital experiences that 
                drive measurable business growth and exceed expectations.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 mb-12"
              >
            <a
  href="https://wa.me/447429188158?text=Hello!%20I%20want%20to%20start%20my%20project."
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="lg"
    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-xl hover:shadow-2xl transition-all duration-300 text-lg px-8 py-6 group"
  >
    Start Your Project
    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
  </Button>
</a>

                <Link to="/portfolio">
                  <Button size="lg" variant="outline" className="border-2 text-lg px-8 py-6 hover:bg-white hover:shadow-lg transition-all duration-300">
                    View Our Work
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="grid grid-cols-3 gap-8"
              >
                <div>
                  <div className="text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-1">500+</div>
                  <p className="text-sm text-gray-600">Projects Delivered</p>
                </div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-1">98%</div>
                  <p className="text-sm text-gray-600">Client Satisfaction</p>
                </div>
                <div>
                  <div className="text-3xl bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-1">24/7</div>
                  <p className="text-sm text-gray-600">Support</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform rotate-6 opacity-10" />
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src={Hero}
                      alt="Modern Technology"
                    className="w-full h-auto"
                  />
                </div>
                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-8 -left-8 bg-white rounded-2xl shadow-2xl p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Success Rate</p>
                      <p className="text-2xl bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">98%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100"
            >
              Our Expertise
            </motion.div>
            <h2 className="mb-6 text-4xl lg:text-5xl">
              <span className="block text-gray-900">Comprehensive Digital</span>
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From concept to deployment, we deliver world-class solutions that drive real business results
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 group cursor-pointer border-2 hover:border-transparent relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <service.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    
                    <h3 className="mb-4 text-2xl group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                      {service.description}
                    </p>
                    
                    <Link
                      to="/services"
                      className="inline-flex items-center text-blue-600 hover:text-purple-600 group-hover:translate-x-2 transition-all"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

     {/* Why Choose Us */}
<section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl" />
  </div>

  <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <h2 className="mb-6 text-4xl lg:text-5xl">
        <span className="block">Why Industry Leaders</span>
        <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Choose DevManiac</span>
      </h2>
      <p className="text-xl text-blue-100 max-w-3xl mx-auto">
        We combine innovation, expertise, and dedication to deliver exceptional results
      </p>
    </motion.div>

    <div className="grid md:grid-cols-3 gap-8">
      {[
        {
          icon: Zap,
          title: 'Lightning Fast Delivery',
          description: 'Agile methodology ensures rapid turnaround without compromising quality',
        },
        {
          icon: Shield,
          title: 'Scalable Solutions',
          description: 'Flexible and future-ready solutions designed to grow with your business needs',
        },
        {
          icon: Award,
          title: 'Proven Excellence',
          description: 'Trusted by global leaders, delivering award-winning solutions with measurable impact',
        },
      ].map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="text-center group"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl"
          >
            <item.icon className="h-10 w-10 text-white" />
          </motion.div>
          <h3 className="mb-4 text-2xl text-white">{item.title}</h3>
          <p className="text-blue-100 leading-relaxed text-lg">{item.description}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>



 {/* Technologies Section (Draggable Slider with Auto Scroll) */}
<section className="py-32 bg-slate-50">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    {/* Section Header */}
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-600 rounded-full border border-blue-100"
      >
        Technologies We Use
      </motion.div>
      <h2 className="text-4xl lg:text-5xl mb-4">
        <span className="block text-gray-900">Our Tech Stack</span>
        <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          For World-Class Solutions
        </span>
      </h2>
    </motion.div>

    {/* Draggable Slider */}
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-6 cursor-grab"
        drag="x"
        dragConstraints={{ left: -2000, right: 0 }} // Large left constraint for many items
        whileTap={{ cursor: 'grabbing' }}
        animate={{ x: [0, -500, 0] }} // Auto-slide animation
        transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
      >
        {[
          { name: 'React', icon: '⚛️' },
          { name: 'React Native', icon: '📱' },
          { name: 'Node.js', icon: '🟢' },
          { name: 'TypeScript', icon: '🟦' },
          { name: 'MongoDB', icon: '🍃' },
          { name: 'Tailwind CSS', icon: '🌬️' },
          { name: 'Figma', icon: '🎨' },
          { name: 'Firebase', icon: '🔥' },
          { name: 'Docker', icon: '🐳' },
          { name: 'AWS', icon: '☁️' },
          { name: 'Next.js', icon: '🟪' },
          { name: 'GraphQL', icon: '🔺' },
          { name: 'Python', icon: '🐍' },
          { name: 'Django', icon: '🌿' },
          { name: 'PostgreSQL', icon: '🐘' },
          { name: 'Redux', icon: '🔴' },
          { name: 'Vite', icon: '⚡' },
          { name: 'Jest', icon: '🧪' },
          { name: 'Tailwind UI', icon: '🖌️' },
        ].map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex-shrink-0 w-48 flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <div className="text-5xl mb-4">{tech.icon}</div>
            <p className="text-lg font-semibold text-gray-700 text-center">{tech.name}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </div>
</section>



      {/* Testimonials */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block mb-4 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100"
            >
              Client Success Stories
            </motion.div>
            <h2 className="mb-6 text-4xl lg:text-5xl">
              <span className="block">Trusted by Industry</span>
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Leaders Worldwide</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-blue-200 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full filter blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative z-10">
                    <div className="flex gap-1 mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <motion.span
                          key={i}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + i * 0.05 }}
                          className="text-2xl text-yellow-400"
                        >
                          ★
                        </motion.span>
                      ))}
                    </div>
                    
                    <p className="text-gray-700 mb-8 italic leading-relaxed text-lg">
                      "{testimonial.content}"
                    </p>
                    
                    <div className="flex items-center gap-4">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-14 h-14 rounded-full object-cover border-2 border-blue-100"
                      />
                      <div>
                        <p className="text-lg">{testimonial.name}</p>
                        <p className="text-sm text-gray-600">{testimonial.role}</p>
                        <p className="text-xs text-blue-600">{testimonial.company}</p>
                      </div>
                    </div>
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
              Ready to Build Something Extraordinary?
            </h2>
            <p className="mb-10 text-blue-50 max-w-3xl mx-auto text-xl leading-relaxed">
              Join hundreds of satisfied clients who have transformed their business with our innovative solutions
            </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
<a
  href="https://wa.me/447429188158?text=Hello!%20I%20want%20to%20start%20my%20project." // replace with your WhatsApp number
  target="_blank"
  rel="noopener noreferrer"
>
  <Button
    size="lg"
    variant="secondary"
    className="
      bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
      text-white font-semibold text-lg px-8 py-6 rounded-2xl
      shadow-xl hover:shadow-2xl transform hover:scale-105 
      transition-all duration-300 flex items-center justify-center
    "
  >
    Start Your Project Now
    <ArrowRight className="ml-2 h-5 w-5" />
  </Button>
</a>


  <Link to="/portfolio">
    <Button
      size="lg"
      variant="secondary"
      className="
        border-2 border-white text-white text-lg px-8 py-6 rounded-2xl
        bg-white/10 backdrop-blur-md
        hover:bg-gradient-to-r hover:from-blue-500 hover:via-purple-500 hover:to-pink-500 
        hover:text-white shadow-xl hover:shadow-2xl 
        transform hover:scale-105 transition-all duration-300
      "
    >
      Explore Our Portfolio
    </Button>
  </Link>
</div>

          </motion.div>
        </div>
      </section>
    </div>
  );
}
