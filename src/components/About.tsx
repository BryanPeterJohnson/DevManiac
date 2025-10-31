import { motion } from 'motion/react';
import { Target, Eye, Users, Award, Rocket, Heart, TrendingUp, Shield, Zap, CheckCircle2 } from 'lucide-react';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import '../../global.d.ts';
import Team from '../assets/About/Team.jpeg'

const values = [
  {
    icon: Rocket,
    title: 'Innovation First',
    description: 'Pioneering cutting-edge solutions that shape the future of technology',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Client Success',
    description: 'Your growth is our mission - we measure success by your achievements',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    icon: Award,
    title: 'Excellence Always',
    description: 'Uncompromising quality standards in every line of code we deliver',
    gradient: 'from-emerald-600 to-teal-500',
  },
  {
    icon: Heart,
    title: 'Passionate Team',
    description: 'A culture of dedication, creativity, and continuous improvement',
    gradient: 'from-orange-600 to-red-500',
  },
];

const achievements = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '500+', label: 'Successful Projects' },
  { value: '98%', label: 'Client Retention' },
  { value: '50+', label: 'Industry Awards' },
];

export default function About() {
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
              className="inline-block mb-6 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full shadow-lg border border-blue-100"
            >
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">About DevManiac</span>
            </motion.div>
            
            <h1 className="mb-8 text-5xl lg:text-6xl">
              <span className="block text-gray-900">Transforming Ideas Into</span>
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Digital Excellence
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              We are a team of passionate innovators, designers, and engineers committed to 
              delivering world-class digital solutions that drive transformative business growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements Bar */}
      <section className="py-16 bg-white border-y">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  {achievement.value}
                </div>
                <p className="text-gray-600">{achievement.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-32 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl transform -rotate-6 opacity-10" />
                <ImageWithFallback
                  src={Team}
                  alt="DevManiac Team"
                  className="relative rounded-3xl shadow-2xl"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block mb-6 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
                Our Journey
              </div>
              
              <h2 className="mb-6 text-4xl lg:text-5xl">
                <span className="block text-gray-900">Building the Future</span>
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Since 2008
                </span>
              </h2>
              
              <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                <p>
                  Founded with a vision to revolutionize digital experiences, DevManiac has grown 
                  from a passionate startup to a trusted technology partner for businesses worldwide.
                </p>
                <p>
                  Our journey has been marked by continuous innovation, unwavering commitment to 
                  excellence, and a track record of delivering solutions that exceed expectations.
                </p>
                <p>
                  Today, we pride ourselves on being at the forefront of technology, helping 
                  organizations transform their digital presence and achieve unprecedented growth.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mt-10">
                {[ 
                  { icon: TrendingUp, text: 'Exponential Growth' },
                  { icon: Shield, text: 'ISO Certified' },
                  { icon: Award, text: 'Award Winning' },
                  { icon: CheckCircle2, text: '98% Success Rate' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-gray-700">{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-32 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-10 h-full bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-500">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-8 shadow-2xl"
                >
                  <Target className="h-10 w-10 text-white" />
                </motion.div>
                <h2 className="mb-6 text-3xl text-white">Our Mission</h2>
                <p className="text-blue-100 leading-relaxed text-lg">
                  To empower businesses with innovative digital solutions that drive growth, enhance 
                  efficiency, and create lasting value. We strive to be more than just a service 
                  provider—we aim to be your trusted technology partner on the journey to success.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-10 h-full bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/15 transition-all duration-500">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-8 shadow-2xl"
                >
                  <Eye className="h-10 w-10 text-white" />
                </motion.div>
                <h2 className="mb-6 text-3xl text-white">Our Vision</h2>
                <p className="text-blue-100 leading-relaxed text-lg">
                  To be recognized as a global leader in digital transformation, known for our innovation, 
                  quality, and unwavering commitment to client success. We envision a future where technology 
                  seamlessly integrates with business strategy to create extraordinary outcomes.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="inline-block mb-6 px-4 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100">
              Our Core Values
            </div>
            <h2 className="mb-6 text-4xl lg:text-5xl">
              <span className="block text-gray-900">What Drives Us to</span>
              <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Excellence Every Day
              </span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <Card className="p-8 h-full hover:shadow-2xl transition-all duration-500 border-2 hover:border-transparent relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-r ${value.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                  
                  <div className="relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className={`w-16 h-16 bg-gradient-to-r ${value.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <value.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="mb-4 text-xl">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
