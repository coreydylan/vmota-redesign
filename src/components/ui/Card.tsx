import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, User } from 'lucide-react';

interface CardProps {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  href?: string;
  date?: string;
  time?: string;
  location?: string;
  author?: string;
  tags?: string[];
  variant?: 'exhibition' | 'event' | 'news' | 'artist';
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  description,
  image,
  imageAlt,
  href,
  date,
  time,
  location,
  author,
  tags,
  variant = 'exhibition',
  className = '',
  onClick,
}) => {
  const cardContent = (
    <motion.div
      className={`group relative bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${className}`}
      whileHover={{ y: -4 }}
      onClick={onClick}
    >
      {/* Image Section */}
      {image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-vmota-gray-100">
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {variant === 'exhibition' && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
        </div>
      )}

      {/* Content Section */}
      <div className="p-6">
        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs font-medium bg-vmota-gray-100 text-vmota-gray-700 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title & Subtitle */}
        <h3 className="text-xl font-serif font-semibold text-vmota-gray-900 mb-2 group-hover:text-vmota-blue transition-colors">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm text-vmota-gray-600 mb-2">{subtitle}</p>
        )}

        {/* Description */}
        {description && (
          <p className="text-vmota-gray-600 line-clamp-3 mb-4">{description}</p>
        )}

        {/* Metadata */}
        <div className="flex flex-wrap gap-4 text-sm text-vmota-gray-500">
          {date && (
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
          )}
          {time && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{time}</span>
            </div>
          )}
          {location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{location}</span>
            </div>
          )}
          {author && (
            <div className="flex items-center gap-1">
              <User className="w-4 h-4" />
              <span>{author}</span>
            </div>
          )}
        </div>

        {/* Call to Action */}
        {href && (
          <div className="mt-4">
            <span className="text-vmota-blue font-medium group-hover:underline">
              Learn More →
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href}>
        <a className="block">{cardContent}</a>
      </Link>
    );
  }

  return cardContent;
};

export default Card;