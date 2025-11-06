'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Layout from '@/components/layout/Layout';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Calendar, User, Share2, Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';

// This would normally fetch data based on the slug
const getExhibitionData = (slug: string) => {
  // Sample data for demonstration
  return {
    title: 'Interpretations 2025',
    subtitle: 'A National Juried Exhibition',
    startDate: 'October 18, 2024',
    endDate: 'January 31, 2026',
    curator: 'Jane Smith',
    description: `This juried exhibition showcases the finest in contemporary textile art from across the nation.
    Artists were invited to interpret themes of identity, culture, and craft through innovative fiber techniques.

    The exhibition features 45 works by 38 artists, representing diverse perspectives and approaches to textile art.
    From traditional quilting techniques reimagined for the 21st century to experimental mixed-media installations,
    Interpretations 2025 celebrates the dynamic evolution of fiber arts.`,
    curatorStatement: `"In selecting works for Interpretations 2025, I was struck by the incredible diversity and innovation
    in contemporary textile art. These artists are pushing boundaries, challenging conventions, and creating works that
    speak to our current moment while honoring the rich traditions of fiber arts." - Jane Smith, Curator`,
    images: [
      '/images/exhibitions/interp-1.jpg',
      '/images/exhibitions/interp-2.jpg',
      '/images/exhibitions/interp-3.jpg',
    ],
    artists: [
      { name: 'Maria Rodriguez', work: 'Threads of Memory' },
      { name: 'John Chen', work: 'Urban Tapestry' },
      { name: 'Sarah Williams', work: 'Nature\'s Whisper' },
    ],
    events: [
      { date: 'Nov 15, 2024', time: '6:00 PM', title: 'Opening Reception' },
      { date: 'Dec 5, 2024', time: '2:00 PM', title: 'Curator\'s Tour' },
      { date: 'Jan 10, 2025', time: '1:00 PM', title: 'Artist Talk' },
    ],
  };
};

export default function ExhibitionDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const exhibition = getExhibitionData(slug);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % exhibition.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + exhibition.images.length) % exhibition.images.length);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end bg-gradient-to-b from-vmota-gray-100 to-white">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-gradient-to-br from-vmota-blue/10 to-vmota-orange/10" />
        </div>
        <div className="relative z-10 container-vmota pb-12 pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-vmota-blue font-medium mb-2">{exhibition.subtitle}</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-vmota-gray-900 mb-4">
              {exhibition.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-vmota-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{exhibition.startDate} – {exhibition.endDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>Curated by {exhibition.curator}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container-vmota">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="relative aspect-[16/9] bg-vmota-gray-100 rounded-lg overflow-hidden group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-vmota-blue to-vmota-orange rounded-lg mb-4 mx-auto" />
                      <p className="text-vmota-gray-600">Exhibition Image {currentImageIndex + 1}</p>
                    </div>
                  </div>

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Image Dots */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {exhibition.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex ? 'bg-white w-8' : 'bg-white/50'
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <h2 className="text-2xl font-serif font-semibold mb-4">About the Exhibition</h2>
                <div className="prose prose-lg text-vmota-gray-600 space-y-4">
                  {exhibition.description.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph.trim()}</p>
                  ))}
                </div>
              </motion.div>

              {/* Curator's Statement */}
              <motion.div
                className="mt-12 p-6 bg-vmota-gray-50 rounded-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h3 className="text-xl font-serif font-semibold mb-3">Curator's Statement</h3>
                <p className="text-vmota-gray-600 italic">{exhibition.curatorStatement}</p>
              </motion.div>

              {/* Featured Artists */}
              <motion.div
                className="mt-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-xl font-serif font-semibold mb-6">Featured Artists</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {exhibition.artists.map((artist, index) => (
                    <div key={index} className="p-4 bg-white border border-vmota-gray-200 rounded-lg">
                      <p className="font-medium text-vmota-gray-900">{artist.name}</p>
                      <p className="text-sm text-vmota-gray-600">"{artist.work}"</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="lg:col-span-1">
              {/* Action Buttons */}
              <motion.div
                className="sticky top-24 space-y-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Button href="/visit" variant="primary" fullWidth>
                  Plan Your Visit
                </Button>
                <Button variant="secondary" fullWidth>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Exhibition
                </Button>
                <Button variant="ghost" fullWidth>
                  <Heart className="w-4 h-4 mr-2" />
                  Save to Favorites
                </Button>

                {/* Related Events */}
                <div className="mt-8 p-6 bg-vmota-gray-50 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">Related Events</h3>
                  <div className="space-y-3">
                    {exhibition.events.map((event, index) => (
                      <div key={index} className="pb-3 border-b border-vmota-gray-200 last:border-0">
                        <p className="font-medium text-vmota-gray-900">{event.title}</p>
                        <p className="text-sm text-vmota-gray-600">
                          {event.date} • {event.time}
                        </p>
                      </div>
                    ))}
                  </div>
                  <Button href="/events" variant="ghost" fullWidth className="mt-4">
                    View All Events
                  </Button>
                </div>

                {/* Visit Info */}
                <div className="mt-6 p-6 bg-vmota-blue/5 border border-vmota-blue/20 rounded-lg">
                  <h3 className="text-lg font-semibold mb-3 text-vmota-blue">Admission</h3>
                  <p className="text-vmota-gray-700 font-medium mb-2">FREE</p>
                  <p className="text-sm text-vmota-gray-600">Donations welcomed</p>
                  <div className="mt-4 pt-4 border-t border-vmota-blue/20">
                    <p className="text-sm text-vmota-gray-700">
                      <strong>Hours:</strong><br />
                      Tue - Sat: 10 AM - 4 PM
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}