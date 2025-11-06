'use client';

import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/ui/Hero';
import Card from '@/components/ui/Card';
import { motion, AnimatePresence } from 'framer-motion';
import { Exhibition } from '@/lib/types';

// Sample exhibition data
const allExhibitions: Exhibition[] = [
  // Current
  {
    id: '1',
    title: 'Interpretations 2025',
    subtitle: 'A National Juried Exhibition',
    startDate: 'Oct 18, 2024',
    endDate: 'Jan 31, 2026',
    description: 'A showcase of innovative contemporary textile art from artists across the nation.',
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
    startDate: 'Oct 18, 2024',
    endDate: 'Jan 31, 2026',
    description: 'Wearable art that pushes the boundaries between fashion and fine art.',
    featuredImage: '/images/exhibitions/artwear.jpg',
    images: [],
    artists: [],
    category: 'current',
    slug: 'artwear',
  },
  // Upcoming
  {
    id: '3',
    title: 'Threads of Memory',
    subtitle: 'Personal Narratives in Textile',
    startDate: 'Feb 15, 2026',
    endDate: 'May 30, 2026',
    description: 'Artists explore personal and collective memories through fiber art.',
    featuredImage: '/images/exhibitions/threads-memory.jpg',
    images: [],
    artists: [],
    category: 'upcoming',
    slug: 'threads-of-memory',
  },
  // Past
  {
    id: '4',
    title: 'Quilt Visions 2024',
    subtitle: 'International Quilt Exhibition',
    startDate: 'Mar 1, 2024',
    endDate: 'Jun 15, 2024',
    description: 'The premier international exhibition of art quilts.',
    featuredImage: '/images/exhibitions/quilt-visions-2024.jpg',
    images: [],
    artists: [],
    category: 'past',
    slug: 'quilt-visions-2024',
  },
  {
    id: '5',
    title: 'California Fibers',
    subtitle: 'Regional Artists Showcase',
    startDate: 'Sep 10, 2023',
    endDate: 'Dec 20, 2023',
    description: 'Celebrating fiber artists from across California.',
    featuredImage: '/images/exhibitions/california-fibers.jpg',
    images: [],
    artists: [],
    category: 'past',
    slug: 'california-fibers',
  },
  {
    id: '6',
    title: 'Deeds Not Words',
    subtitle: 'Activism in Textile Art',
    startDate: 'Jan 15, 2023',
    endDate: 'Apr 30, 2023',
    description: 'Exploring social justice themes through fiber art.',
    featuredImage: '/images/exhibitions/deeds-not-words.jpg',
    images: [],
    artists: [],
    category: 'past',
    slug: 'deeds-not-words',
  },
];

const categories = ['all', 'current', 'upcoming', 'past', 'virtual'];

export default function ExhibitionsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExhibitions = allExhibitions.filter((exhibition) => {
    const matchesCategory = activeCategory === 'all' || exhibition.category === activeCategory;
    const matchesSearch = exhibition.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          exhibition.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <Hero
        title="Exhibitions"
        subtitle="Explore Our Collections"
        description="Discover the beauty and innovation of textile art through our diverse exhibitions"
        height="medium"
        alignment="center"
      />

      <section className="py-16">
        <div className="container-vmota">
          {/* Filters and Search */}
          <div className="mb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`px-6 py-2 rounded-full font-medium transition-all ${
                      activeCategory === category
                        ? 'bg-vmota-blue text-white'
                        : 'bg-vmota-gray-100 text-vmota-gray-700 hover:bg-vmota-gray-200'
                    }`}
                  >
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </button>
                ))}
              </div>

              {/* Search Bar */}
              <div className="w-full lg:w-96">
                <input
                  type="text"
                  placeholder="Search exhibitions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-vmota-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                />
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-vmota-gray-600">
              Showing <span className="font-semibold">{filteredExhibitions.length}</span> exhibition{filteredExhibitions.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Exhibition Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory + searchTerm}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredExhibitions.map((exhibition, index) => (
                <motion.div
                  key={exhibition.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    title={exhibition.title}
                    subtitle={exhibition.subtitle}
                    description={exhibition.description}
                    image={exhibition.featuredImage}
                    href={`/exhibitions/${exhibition.slug}`}
                    date={`${exhibition.startDate} - ${exhibition.endDate}`}
                    variant="exhibition"
                    tags={[exhibition.category]}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty State */}
          {filteredExhibitions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-vmota-gray-600 text-lg">No exhibitions found matching your criteria.</p>
              <button
                onClick={() => {
                  setActiveCategory('all');
                  setSearchTerm('');
                }}
                className="mt-4 text-vmota-blue hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}