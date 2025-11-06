import React from 'react';
import { motion } from 'framer-motion';
import Card from '../ui/Card';
import { Exhibition } from '@/lib/types';

interface ExhibitionGridProps {
  exhibitions: Exhibition[];
  columns?: 1 | 2 | 3 | 4;
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
  viewAllHref?: string;
}

const ExhibitionGrid: React.FC<ExhibitionGridProps> = ({
  exhibitions,
  columns = 3,
  title,
  subtitle,
  showViewAll = true,
  viewAllHref = '/exhibitions',
}) => {
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section className="py-16 bg-vmota-gray-50">
      <div className="container-vmota">
        {/* Section Header */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-vmota-gray-900 mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-vmota-gray-600 max-w-2xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* Exhibition Cards */}
        <motion.div
          className={`grid ${gridCols[columns]} gap-6 md:gap-8`}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {exhibitions.map((exhibition) => (
            <motion.div key={exhibition.id} variants={itemVariants}>
              <Card
                title={exhibition.title}
                subtitle={exhibition.subtitle}
                description={exhibition.description}
                image={exhibition.featuredImage}
                imageAlt={`${exhibition.title} exhibition`}
                href={`/exhibitions/${exhibition.slug}`}
                date={`${exhibition.startDate} - ${exhibition.endDate}`}
                variant="exhibition"
                tags={[exhibition.category]}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        {showViewAll && (
          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <a
              href={viewAllHref}
              className="inline-flex items-center gap-2 text-vmota-blue hover:text-blue-700 font-medium transition-colors"
            >
              <span>View All Exhibitions</span>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ExhibitionGrid;