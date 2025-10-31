import { motion } from 'motion/react';
import { Mail, Phone, Send, Clock, MessageSquare } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useState } from 'react';

const contactInfo = [
  {
    icon: Mail,
    title: 'Email Us',
    details: 'devmaniac@gmail.com',
    link: 'mailto:devmaniac@gmail.com',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: '+44 7429 188158',
    link: 'tel:+447429188158',
  },
  {
    icon: Phone,
    title: 'Call Us',
    details: '03191154307',
    link: 'tel:+923191154307',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Mon - Sat: 9:00 AM - 6:00 PM',
    link: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              Get in Touch
            </motion.div>
            <h1 className="mb-6">Let's Build Something Amazing Together</h1>
            <p className="text-gray-600">
              Have a project in mind? We'd love to hear from you. Send us a message and 
              we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center hover:shadow-xl transition-all group cursor-pointer">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4"
                  >
                    <info.icon className="h-7 w-7 text-white" />
                  </motion.div>
                  <h3 className="mb-2">{info.title}</h3>
                  {info.link ? (
                    <a
                      href={info.link}
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                      target={info.link.startsWith('http') ? '_blank' : undefined}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {info.details}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-600">{info.details}</p>
                  )}
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Contact Form Only */}
          <div className="grid lg:grid-cols-1 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2>Send Us a Message</h2>
                    <p className="text-sm text-gray-600">We'll get back to you within 24 hours</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm mb-2">
                      Your Name *
                    </label>
                    <motion.div
                      animate={{ scale: focused === 'name' ? 1.02 : 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Input
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocused('name')}
                        onBlur={() => setFocused(null)}
                        placeholder="John Doe"
                        className="w-full"
                      />
                    </motion.div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm mb-2">
                        Email Address *
                      </label>
                      <motion.div
                        animate={{ scale: focused === 'email' ? 1.02 : 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() => setFocused('email')}
                          onBlur={() => setFocused(null)}
                          placeholder="john@example.com"
                          className="w-full"
                        />
                      </motion.div>
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm mb-2">
                        Phone Number
                      </label>
                      <motion.div
                        animate={{ scale: focused === 'phone' ? 1.02 : 1 }}
                        transition={{ type: 'spring', stiffness: 300 }}
                      >
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          onFocus={() => setFocused('phone')}
                          onBlur={() => setFocused(null)}
                          placeholder="+44 7429 188158 / 03191154307"
                          className="w-full"
                        />
                      </motion.div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm mb-2">
                      Subject *
                    </label>
                    <motion.div
                      animate={{ scale: focused === 'subject' ? 1.02 : 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Input
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => setFocused('subject')}
                        onBlur={() => setFocused(null)}
                        placeholder="How can we help you?"
                        className="w-full"
                      />
                    </motion.div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm mb-2">
                      Your Message *
                    </label>
                    <motion.div
                      animate={{ scale: focused === 'message' ? 1.02 : 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      <Textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused(null)}
                        placeholder="Tell us about your project..."
                        rows={6}
                        className="w-full resize-none"
                      />
                    </motion.div>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 group"
                  >
                    Send Message
                    <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
