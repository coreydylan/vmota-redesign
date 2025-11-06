import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Heart } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import Button from '../ui/Button';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-vmota-gray-900 text-white mt-20">
      {/* Newsletter Section */}
      <div className="bg-vmota-blue">
        <div className="container-vmota py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Stay Connected with VMOTA
            </h3>
            <p className="mb-6 text-white/90">
              Join our newsletter for exhibition updates, workshop announcements, and special events.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-md text-vmota-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                aria-label="Email address"
              />
              <Button type="submit" variant="secondary">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container-vmota py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">About VMOTA</h4>
            <p className="text-vmota-gray-300 mb-4">
              San Diego's premier museum dedicated to textile art, celebrating the beauty and cultural significance of fiber arts.
            </p>
            <p className="text-vmota-orange font-semibold">
              Admission is FREE
            </p>
            <p className="text-sm text-vmota-gray-400">
              Donations welcomed
            </p>
          </div>

          {/* Visit Section */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Visit Us</h4>
            <div className="space-y-3 text-vmota-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <p>{SITE_CONFIG.address.street}</p>
                  <p>{SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                <a href={`tel:${SITE_CONFIG.address.phone}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.address.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                <a href={`mailto:${SITE_CONFIG.address.email}`} className="hover:text-white transition-colors">
                  {SITE_CONFIG.address.email}
                </a>
              </div>
            </div>
          </div>

          {/* Hours Section */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Hours</h4>
            <dl className="space-y-2 text-vmota-gray-300">
              <div className="flex justify-between">
                <dt>Tuesday - Saturday</dt>
                <dd>10 AM - 4 PM</dd>
              </div>
              <div className="flex justify-between">
                <dt>Sunday - Monday</dt>
                <dd>Closed</dd>
              </div>
            </dl>
            <div className="mt-4 pt-4 border-t border-vmota-gray-700">
              <p className="text-sm text-vmota-gray-400">
                Holiday closures announced on social media
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-serif font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/exhibitions/current">
                  <a className="text-vmota-gray-300 hover:text-white transition-colors">
                    Current Exhibitions
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/learn/classes">
                  <a className="text-vmota-gray-300 hover:text-white transition-colors">
                    Classes & Workshops
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/membership">
                  <a className="text-vmota-gray-300 hover:text-white transition-colors">
                    Become a Member
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/volunteer">
                  <a className="text-vmota-gray-300 hover:text-white transition-colors">
                    Volunteer
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about/press">
                  <a className="text-vmota-gray-300 hover:text-white transition-colors">
                    Press Room
                  </a>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="mt-12 pt-8 border-t border-vmota-gray-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <a
                href={SITE_CONFIG.social.facebook}
                className="p-2 bg-vmota-gray-800 rounded-full hover:bg-vmota-blue transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                className="p-2 bg-vmota-gray-800 rounded-full hover:bg-vmota-blue transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.social.youtube}
                className="p-2 bg-vmota-gray-800 rounded-full hover:bg-vmota-blue transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>

            <div className="text-center md:text-right text-sm text-vmota-gray-400">
              <p>© {currentYear} Visions Museum of Textile Art. All rights reserved.</p>
              <p className="mt-1">
                Made with <Heart className="inline-block w-4 h-4 text-red-500" /> in San Diego
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Support Bar */}
      <div className="bg-vmota-orange">
        <div className="container-vmota py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-white font-medium">
              Support textile art education and preservation
            </p>
            <Button href="/donate" variant="secondary" size="sm">
              Donate Now
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;