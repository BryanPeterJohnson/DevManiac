import { motion } from 'motion/react';
import { Calendar, User, ArrowRight, TrendingUp, Code, Lightbulb } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

const blogPosts = [
  {
    title: 'The Future of Mobile App Development in 2025',
    excerpt: 'Explore the latest trends and technologies shaping the mobile app development landscape, from AI integration to cross-platform solutions.',
    category: 'Mobile Development',
    author: 'Sarah Martinez',
    date: 'October 28, 2025',
    image: 'https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjE4MzUyMjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '5 min read',
  },
  {
    title: '10 Essential SEO Strategies for 2025',
    excerpt: 'Boost your online visibility with these proven SEO tactics that will help your website rank higher in search results.',
    category: 'Digital Marketing',
    author: 'Michael Chen',
    date: 'October 25, 2025',
    image: 'https://images.unsplash.com/photo-1599658880436-c61792e70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2MTg0MTQwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '7 min read',
  },
  {
    title: 'Building Scalable Web Applications with Modern Frameworks',
    excerpt: 'Learn how to architect and build web applications that can scale to millions of users using React, Next.js, and cloud technologies.',
    category: 'Web Development',
    author: 'David Kim',
    date: 'October 22, 2025',
    image: 'https://images.unsplash.com/photo-1603985585179-3d71c35a537c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxODQyNDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '10 min read',
  },
  {
    title: 'AI and Machine Learning in Software Development',
    excerpt: 'Discover how artificial intelligence is revolutionizing the software development process and creating smarter applications.',
    category: 'Software Development',
    author: 'Emily Chen',
    date: 'October 20, 2025',
    image: 'https://images.unsplash.com/photo-1658806300183-342fe517d68f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwYWJzdHJhY3R8ZW58MXx8fHwxNzYxNzg3MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '8 min read',
  },
  {
    title: 'Social Media Marketing Trends You Cannot Ignore',
    excerpt: 'Stay ahead of the curve with these emerging social media marketing trends that are reshaping digital advertising.',
    category: 'Digital Marketing',
    author: 'Alex Thompson',
    date: 'October 18, 2025',
    image: 'https://images.unsplash.com/photo-1642522029691-029b5a432954?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBjb3Jwb3JhdGV8ZW58MXx8fHwxNzYxODE1NDk2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '6 min read',
  },
  {
    title: 'The Importance of UX Design in Modern Applications',
    excerpt: 'Understanding why user experience design is crucial for the success of your digital products and how to get it right.',
    category: 'Design',
    author: 'Sarah Martinez',
    date: 'October 15, 2025',
    image: 'https://images.unsplash.com/photo-1603985585179-3d71c35a537c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ24lMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzYxODQyNDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    readTime: '5 min read',
  },
];

const featuredPost = blogPosts[0];
const recentPosts = blogPosts.slice(1);

export default function Blog() {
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
              Blog & Insights
            </motion.div>
            <h1 className="mb-6">Stay Updated with Tech Trends</h1>
            <p className="text-gray-600">
              Expert insights, industry news, and practical tips on software development, 
              mobile apps, web design, and digital marketing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="h-6 w-6 text-blue-600" />
              <h2>Featured Article</h2>
            </div>

            <Card className="overflow-hidden group cursor-pointer hover:shadow-2xl transition-all">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative overflow-hidden aspect-video md:aspect-auto">
                  <ImageWithFallback
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="p-8 flex flex-col justify-center">
                  <Badge className="w-fit mb-4 bg-gradient-to-r from-blue-600 to-purple-600">
                    {featuredPost.category}
                  </Badge>

                  <h2 className="mb-4 group-hover:text-blue-600 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-gray-600 mb-6">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                  </div>

                  <button className="inline-flex items-center text-blue-600 hover:text-blue-700 group-hover:translate-x-2 transition-transform">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-2 mb-4">
              <Code className="h-6 w-6 text-purple-600" />
              <h2>Recent Articles</h2>
            </div>
            <p className="text-gray-600">
              Explore our latest insights and expert opinions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all h-full flex flex-col">
                  <div className="relative overflow-hidden aspect-video">
                    <ImageWithFallback
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm">
                        {post.category}
                      </Badge>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-sm text-gray-600 mb-4 flex-1 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-4">
                      <div className="flex items-center gap-2">
                        <User className="h-3 w-3" />
                        <span>{post.author}</span>
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-12">
              <div className="max-w-2xl mx-auto text-center">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                >
                  <Lightbulb className="h-8 w-8 text-white" />
                </motion.div>

                <h2 className="mb-4 text-white">Stay in the Loop</h2>
                <p className="mb-8 text-blue-100">
                  Subscribe to our newsletter for the latest insights, tips, and industry news 
                  delivered directly to your inbox.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                  />
                  <button className="px-6 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
                    Subscribe Now
                  </button>
                </div>

                <p className="mt-4 text-xs text-blue-100">
                  We respect your privacy. Unsubscribe at any time.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="mb-4">Explore by Category</h2>
            <p className="text-gray-600">
              Find articles on topics that interest you most
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Web Development', icon: Code, count: 24 },
              { name: 'Mobile Apps', icon: Code, count: 18 },
              { name: 'Digital Marketing', icon: TrendingUp, count: 31 },
              { name: 'Design & UX', icon: Lightbulb, count: 15 },
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 text-center cursor-pointer hover:shadow-xl transition-all group bg-white">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto mb-4"
                  >
                    <category.icon className="h-7 w-7 text-white" />
                  </motion.div>
                  <h3 className="mb-2 group-hover:text-blue-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-gray-600">{category.count} articles</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
