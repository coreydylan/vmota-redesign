'use client';

import React from 'react';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/ui/Hero';
import ExhibitionGrid from '@/components/exhibition/ExhibitionGrid';
import VisitModule from '@/components/home/VisitModule';
import FeaturedSection from '@/components/home/FeaturedSection';
import { Exhibition } from '@/lib/types';

// Sample exhibition data - in production this would come from a CMS
const currentExhibitions: Exhibition[] = [
  {
    id: '1',
    title: 'Interpretations 2025',
    subtitle: 'A National Juried Exhibition',
    startDate: 'October 18, 2024',
    endDate: 'January 31, 2026',
    description: 'A showcase of innovative contemporary textile art from artists across the nation, exploring themes of identity, culture, and craft.',
    featuredImage: '/images/exhibitions/interpretations-2025.jpg',
    images: [],
    artists: [],
    category: 'current',
    slug: 'interpretations-2025',
  },
  {
    id: '2',
    title: 'ARTwear',
    subtitle: 'Fiber Art Now',
    startDate: 'October 18, 2024',
    endDate: 'January 31, 2026',
    description: 'Wearable art that pushes the boundaries between fashion and fine art, featuring innovative designs and techniques.',
    featuredImage: '/images/exhibitions/artwear.jpg',
    images: [],
    artists: [],
    category: 'current',
    slug: 'artwear',
  },
  {
    id: '3',
    title: 'Sea Creatures',
    subtitle: 'Underwater Inspirations',
    startDate: 'October 29, 2024',
    endDate: 'December 13, 2024',
    description: 'An exploration of marine life through textile art, featuring vibrant colors and organic forms inspired by ocean ecosystems.',
    featuredImage: '/images/exhibitions/sea-creatures.jpg',
    images: [],
    artists: [],
    category: 'current',
    slug: 'sea-creatures',
  },
];

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <Hero
        title="Where Tradition Meets Innovation"
        subtitle="Visions Museum of Textile Art"
        description="Celebrating the beauty and cultural significance of textile art. Free admission, donations welcomed."
        image="/images/heroes/museum-hero.jpg"
        primaryAction={{
          label: 'Plan Your Visit',
          href: '/visit',
        }}
        secondaryAction={{
          label: 'Current Exhibitions',
          href: '#exhibitions',
        }}
        height="large"
        alignment="center"
      />

      {/* Visit Module */}
      <VisitModule />

      {/* Current Exhibitions */}
      <div id="exhibitions">
        <ExhibitionGrid
          exhibitions={currentExhibitions}
          title="Current Exhibitions"
          subtitle="Discover the artistry and innovation of contemporary textile art"
          columns={3}
          showViewAll={true}
          viewAllHref="/exhibitions"
        />
      </div>

      {/* Featured Section */}
      <FeaturedSection />

      {/* Newsletter Section */}
      <section className="py-20 bg-vmota-blue text-white">
        <div className="container-vmota text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">
            Stay Connected
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join our newsletter for exhibition updates, workshop announcements, and special events
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-md text-vmota-gray-900 focus:outline-none focus:ring-4 focus:ring-white/30"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-white text-vmota-blue font-medium rounded-md hover:bg-vmota-gray-100 transition-colors"
            >
              Subscribe
            </button>
          </form>
          <p className="mt-4 text-sm text-white/70">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </section>
    </Layout>
  );
}