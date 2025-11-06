import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Sparkles, Award } from 'lucide-react';
import Button from '../ui/Button';

const FeaturedSection: React.FC = () => {
  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Current Exhibition',
      heading: 'Interpretations 2025',
      description: 'A juried exhibition showcasing innovative textile art from artists across the nation.',
      cta: 'Explore Exhibition',
      href: '/exhibitions/interpretations-2025',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500',
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: 'Upcoming Workshop',
      heading: 'Macramé with Sitoé Thiam',
      description: 'Learn traditional and contemporary macramé techniques in this hands-on workshop.',
      cta: 'Register Now',
      href: '/learn/classes',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Become a Member',
      heading: 'Support Textile Arts',
      description: 'Join our community and enjoy exclusive benefits while supporting fiber arts education.',
      cta: 'Join Today',
      href: '/membership',
      color: 'bg-gradient-to-br from-orange-500 to-red-500',
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: '40th Anniversary',
      heading: 'Celebrating 40 Years',
      description: 'Join us in celebrating four decades of textile art excellence and community engagement.',
      cta: 'Learn More',
      href: '/about/history',
      color: 'bg-gradient-to-br from-green-500 to-teal-500',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white via-vmota-gray-50 to-white">
      <div className="container-vmota">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-vmota-gray-900 mb-4">
            Experience VMOTA
          </h2>
          <p className="text-lg text-vmota-gray-600 max-w-2xl mx-auto">
            Discover exhibitions, join workshops, and become part of our vibrant textile arts community
          </p>
        </motion.div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden">
                {/* Icon Header */}
                <div className={`${feature.color} p-6`}>
                  <div className="text-white/90 mb-2">{feature.icon}</div>
                  <p className="text-white/90 text-sm font-medium uppercase tracking-wide">
                    {feature.title}
                  </p>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold text-vmota-gray-900 mb-3">
                    {feature.heading}
                  </h3>
                  <p className="text-vmota-gray-600 mb-4 line-clamp-3">
                    {feature.description}
                  </p>
                  <a
                    href={feature.href}
                    className="inline-flex items-center gap-2 text-vmota-blue hover:text-blue-700 font-medium transition-colors group-hover:gap-3"
                  >
                    <span>{feature.cta}</span>
                    <svg className="w-4 h-4 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-white rounded-2xl shadow-lg">
            <div className="text-left">
              <h3 className="text-2xl font-serif font-semibold text-vmota-gray-900 mb-2">
                Ready to explore textile art?
              </h3>
              <p className="text-vmota-gray-600">
                Plan your visit today and discover the beauty of fiber arts
              </p>
            </div>
            <Button href="/visit" variant="primary" size="lg">
              Plan Your Visit
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;