import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Clock, MapPin, Calendar, DollarSign, Car, Users } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import Button from '../ui/Button';

const VisitModule: React.FC = () => {
  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Hours',
      content: 'Tue - Sat: 10 AM - 4 PM',
      subtext: 'Closed Sun & Mon',
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: 'Admission',
      content: 'FREE',
      subtext: '$10 suggested donation',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Location',
      content: 'Liberty Station',
      subtext: '2825 Dewey Road, Suite 100',
    },
    {
      icon: <Car className="w-6 h-6" />,
      title: 'Parking',
      content: 'Free Parking',
      subtext: 'Ample spaces available',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container-vmota">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-vmota-gray-900 mb-6">
              Plan Your Visit
            </h2>

            <p className="text-lg text-vmota-gray-600 mb-8">
              Experience the beauty and cultural significance of textile art at San Diego's premier fiber arts museum.
              Located in the vibrant Liberty Station Arts District, VMOTA offers free admission to all visitors.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-vmota-blue/10 rounded-lg flex items-center justify-center text-vmota-blue">
                    {feature.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-vmota-gray-900">{feature.title}</p>
                    <p className="text-vmota-gray-700">{feature.content}</p>
                    <p className="text-sm text-vmota-gray-500">{feature.subtext}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="/visit" variant="primary">
                Get Directions
              </Button>
              <Button href="/visit#accessibility" variant="secondary">
                Accessibility Info
              </Button>
            </div>
          </motion.div>

          {/* Right Content - Map/Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative rounded-lg overflow-hidden shadow-xl">
              {/* Museum Building Image Placeholder */}
              <div className="aspect-[4/3] bg-gradient-to-br from-vmota-blue/20 to-vmota-orange/20 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-vmota-blue mb-4 mx-auto" />
                    <p className="text-vmota-gray-700 font-medium">Liberty Station Arts District</p>
                    <p className="text-vmota-gray-500">Historic Naval Training Center</p>
                  </div>
                </div>
              </div>

              {/* Quick Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <div className="flex items-center gap-4 text-white">
                  <Users className="w-5 h-5" />
                  <span>Groups Welcome • Tours Available</span>
                </div>
              </div>
            </div>

            {/* Special Hours Notice */}
            <motion.div
              className="mt-6 p-4 bg-vmota-orange/10 rounded-lg border-l-4 border-vmota-orange"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-medium text-vmota-gray-900">
                Special Holiday Hours
              </p>
              <p className="text-sm text-vmota-gray-600 mt-1">
                Check our calendar for holiday closures and special events
              </p>
              <Link href="/visit#hours">
                <a className="text-sm text-vmota-blue hover:underline mt-2 inline-block">
                  View Full Schedule →
                </a>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisitModule;