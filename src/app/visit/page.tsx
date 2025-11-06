'use client';

import React from 'react';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/ui/Hero';
import { motion } from 'framer-motion';
import {
  Clock, MapPin, Car, Train, Phone, Mail,
  Accessibility, Baby, Camera, Coffee, Users, Calendar
} from 'lucide-react';
import Button from '@/components/ui/Button';
import { SITE_CONFIG } from '@/lib/constants';

export default function VisitPage() {
  return (
    <Layout>
      <Hero
        title="Plan Your Visit"
        subtitle="Welcome to VMOTA"
        description="Everything you need to know for your visit to the museum"
        height="medium"
        alignment="center"
      />

      <section className="py-16">
        <div className="container-vmota">
          {/* Quick Info Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0 }}
              viewport={{ once: true }}
            >
              <Clock className="w-8 h-8 text-vmota-blue mb-3" />
              <h3 className="font-semibold text-lg mb-2">Hours</h3>
              <p className="text-vmota-gray-700">Tue - Sat: 10 AM - 4 PM</p>
              <p className="text-vmota-gray-600 text-sm">Closed Sun & Mon</p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <MapPin className="w-8 h-8 text-vmota-blue mb-3" />
              <h3 className="font-semibold text-lg mb-2">Location</h3>
              <p className="text-vmota-gray-700">Liberty Station</p>
              <p className="text-vmota-gray-600 text-sm">Arts District</p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Car className="w-8 h-8 text-vmota-blue mb-3" />
              <h3 className="font-semibold text-lg mb-2">Parking</h3>
              <p className="text-vmota-gray-700">Free Parking</p>
              <p className="text-vmota-gray-600 text-sm">Ample spaces</p>
            </motion.div>

            <motion.div
              className="bg-white p-6 rounded-lg shadow-md"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-3xl mb-3">💵</div>
              <h3 className="font-semibold text-lg mb-2">Admission</h3>
              <p className="text-vmota-gray-700 font-bold">FREE</p>
              <p className="text-vmota-gray-600 text-sm">Donations welcome</p>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div>
              {/* Getting Here */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-serif font-semibold mb-6">Getting Here</h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-vmota-blue" />
                      Address
                    </h3>
                    <address className="not-italic text-vmota-gray-700">
                      {SITE_CONFIG.address.street}<br />
                      {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state} {SITE_CONFIG.address.zip}
                    </address>
                    <div className="mt-3">
                      <Button
                        href={`https://maps.google.com/?q=${encodeURIComponent(SITE_CONFIG.address.street + ' ' + SITE_CONFIG.address.city)}`}
                        variant="secondary"
                        size="sm"
                      >
                        Get Directions
                      </Button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Car className="w-5 h-5 text-vmota-blue" />
                      By Car
                    </h3>
                    <p className="text-vmota-gray-700">
                      From I-5: Take the Sea World Drive/Tecolote Road exit. Head west on Sea World Drive,
                      which becomes North Harbor Drive. Turn left on Rosecrans Street, then right on Truxtun Road.
                      Enter Liberty Station and follow signs to the Arts District.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Train className="w-5 h-5 text-vmota-blue" />
                      Public Transit
                    </h3>
                    <p className="text-vmota-gray-700">
                      Take MTS Bus Route 28 to Liberty Station. The museum is a short walk from the transit center.
                      Visit sdmts.com for schedules and trip planning.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                      <Car className="w-5 h-5 text-vmota-blue" />
                      Parking
                    </h3>
                    <p className="text-vmota-gray-700">
                      Free parking is available throughout Liberty Station. The closest parking is located
                      directly in front of the museum building. Additional parking is available in nearby lots.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-serif font-semibold mb-6">Contact</h2>
                <div className="space-y-4">
                  <a
                    href={`tel:${SITE_CONFIG.address.phone}`}
                    className="flex items-center gap-3 text-vmota-gray-700 hover:text-vmota-blue transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                    <span>{SITE_CONFIG.address.phone}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.address.email}`}
                    className="flex items-center gap-3 text-vmota-gray-700 hover:text-vmota-blue transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                    <span>{SITE_CONFIG.address.email}</span>
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Column */}
            <div>
              {/* Museum Hours */}
              <motion.div
                className="mb-12"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                id="hours"
              >
                <h2 className="text-2xl font-serif font-semibold mb-6">Museum Hours</h2>
                <div className="bg-vmota-gray-50 rounded-lg p-6">
                  <dl className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Tuesday</dt>
                      <dd>{SITE_CONFIG.hours.tuesday}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Wednesday</dt>
                      <dd>{SITE_CONFIG.hours.wednesday}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Thursday</dt>
                      <dd>{SITE_CONFIG.hours.thursday}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Friday</dt>
                      <dd>{SITE_CONFIG.hours.friday}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Saturday</dt>
                      <dd>{SITE_CONFIG.hours.saturday}</dd>
                    </div>
                    <div className="flex justify-between py-2 border-b border-vmota-gray-200">
                      <dt className="font-medium">Sunday</dt>
                      <dd className="text-vmota-gray-500">{SITE_CONFIG.hours.sunday}</dd>
                    </div>
                    <div className="flex justify-between py-2">
                      <dt className="font-medium">Monday</dt>
                      <dd className="text-vmota-gray-500">{SITE_CONFIG.hours.monday}</dd>
                    </div>
                  </dl>

                  <div className="mt-6 p-4 bg-vmota-orange/10 rounded-lg">
                    <p className="text-sm font-medium text-vmota-gray-900">Holiday Closures</p>
                    <p className="text-sm text-vmota-gray-700 mt-1">
                      The museum is closed on major holidays. Check our calendar for specific dates.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Accessibility */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                id="accessibility"
              >
                <h2 className="text-2xl font-serif font-semibold mb-6">Accessibility</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Accessibility className="w-5 h-5 text-vmota-blue mt-1" />
                    <div>
                      <p className="font-medium">Wheelchair Accessible</p>
                      <p className="text-vmota-gray-600 text-sm">
                        The museum is fully wheelchair accessible with ramps and elevators.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Baby className="w-5 h-5 text-vmota-blue mt-1" />
                    <div>
                      <p className="font-medium">Family Friendly</p>
                      <p className="text-vmota-gray-600 text-sm">
                        Stroller accessible. Changing facilities available in restrooms.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-vmota-blue mt-1" />
                    <div>
                      <p className="font-medium">Group Visits</p>
                      <p className="text-vmota-gray-600 text-sm">
                        Groups of 10 or more, please call ahead to schedule your visit.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Museum Amenities */}
          <motion.div
            className="mt-16 p-8 bg-vmota-gray-50 rounded-lg"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-serif font-semibold mb-6 text-center">Museum Amenities</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <Camera className="w-8 h-8 text-vmota-blue mx-auto mb-3" />
                <p className="font-medium">Photography</p>
                <p className="text-sm text-vmota-gray-600">Personal photography allowed (no flash)</p>
              </div>
              <div className="text-center">
                <Coffee className="w-8 h-8 text-vmota-blue mx-auto mb-3" />
                <p className="font-medium">Nearby Dining</p>
                <p className="text-sm text-vmota-gray-600">Multiple restaurants in Liberty Station</p>
              </div>
              <div className="text-center">
                <Users className="w-8 h-8 text-vmota-blue mx-auto mb-3" />
                <p className="font-medium">Guided Tours</p>
                <p className="text-sm text-vmota-gray-600">Available for groups by appointment</p>
              </div>
              <div className="text-center">
                <Calendar className="w-8 h-8 text-vmota-blue mx-auto mb-3" />
                <p className="font-medium">Special Events</p>
                <p className="text-sm text-vmota-gray-600">Check our calendar for programs</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}