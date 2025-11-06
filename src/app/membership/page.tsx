'use client';

import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import Hero from '@/components/ui/Hero';
import { motion } from 'framer-motion';
import { Check, Gift, Star, Heart, Users } from 'lucide-react';
import Button from '@/components/ui/Button';
import { MEMBERSHIP_LEVELS } from '@/lib/constants';

export default function MembershipPage() {
  const [selectedLevel, setSelectedLevel] = useState('Family');

  const membershipIcons = {
    Individual: <Users className="w-8 h-8" />,
    Family: <Heart className="w-8 h-8" />,
    Patron: <Star className="w-8 h-8" />,
    Benefactor: <Gift className="w-8 h-8" />,
  };

  return (
    <Layout>
      <Hero
        title="Become a Member"
        subtitle="Support Textile Arts"
        description="Join our community and help preserve the art and craft of textiles for future generations"
        height="medium"
        alignment="center"
      />

      <section className="py-16">
        <div className="container-vmota">
          {/* Benefits Overview */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-serif font-bold mb-6">Why Become a Member?</h2>
            <p className="text-lg text-vmota-gray-600 max-w-3xl mx-auto mb-8">
              Your membership supports our exhibitions, educational programs, and community outreach.
              Members enjoy exclusive benefits while helping preserve and promote textile arts.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="w-16 h-16 bg-vmota-blue/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Heart className="w-8 h-8 text-vmota-blue" />
                </div>
                <p className="font-medium">Support the Arts</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-vmota-orange/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-8 h-8 text-vmota-orange" />
                </div>
                <p className="font-medium">Member Benefits</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-vmota-blue/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-8 h-8 text-vmota-blue" />
                </div>
                <p className="font-medium">Join Community</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-vmota-orange/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="w-8 h-8 text-vmota-orange" />
                </div>
                <p className="font-medium">Exclusive Access</p>
              </div>
            </div>
          </motion.div>

          {/* Membership Levels */}
          <div className="mb-16">
            <h2 className="text-2xl font-serif font-semibold text-center mb-8">Choose Your Membership Level</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {MEMBERSHIP_LEVELS.map((level, index) => (
                <motion.div
                  key={level.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative rounded-lg p-6 cursor-pointer transition-all ${
                    selectedLevel === level.name
                      ? 'bg-white ring-2 ring-vmota-blue shadow-xl'
                      : 'bg-white shadow-md hover:shadow-lg'
                  }`}
                  onClick={() => setSelectedLevel(level.name)}
                >
                  {level.name === 'Family' && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-vmota-orange text-white px-3 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-4">
                    <div className={`inline-block p-3 rounded-full mb-3 ${
                      selectedLevel === level.name ? 'bg-vmota-blue/10 text-vmota-blue' : 'bg-vmota-gray-100 text-vmota-gray-600'
                    }`}>
                      {membershipIcons[level.name as keyof typeof membershipIcons]}
                    </div>
                    <h3 className="text-xl font-serif font-semibold">{level.name}</h3>
                    <p className="text-3xl font-bold text-vmota-blue mt-2">
                      ${level.price}
                      <span className="text-sm text-vmota-gray-600 font-normal">/year</span>
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {level.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-vmota-gray-700">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={selectedLevel === level.name ? 'primary' : 'secondary'}
                    fullWidth
                    className="mt-6"
                  >
                    Select {level.name}
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Join Form */}
          <motion.div
            className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-serif font-semibold mb-6 text-center">
              Complete Your Membership
            </h3>

            <div className="mb-6 p-4 bg-vmota-gray-50 rounded-lg">
              <p className="text-sm text-vmota-gray-600">Selected Level:</p>
              <p className="text-lg font-semibold">{selectedLevel} Membership</p>
              <p className="text-2xl font-bold text-vmota-blue">
                ${MEMBERSHIP_LEVELS.find(l => l.name === selectedLevel)?.price}/year
              </p>
            </div>

            <form className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-vmota-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-vmota-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-vmota-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-vmota-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-vmota-gray-700 mb-1">
                  Mailing Address
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue mb-2"
                  placeholder="Street Address"
                />
                <div className="grid md:grid-cols-3 gap-2">
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                    placeholder="City"
                  />
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                    placeholder="State"
                  />
                  <input
                    type="text"
                    className="w-full px-4 py-2 border border-vmota-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-vmota-blue"
                    placeholder="ZIP"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="newsletter"
                  className="mt-1"
                />
                <label htmlFor="newsletter" className="text-sm text-vmota-gray-700">
                  I would like to receive the VMOTA newsletter with updates about exhibitions and events
                </label>
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="gift"
                  className="mt-1"
                />
                <label htmlFor="gift" className="text-sm text-vmota-gray-700">
                  This membership is a gift
                </label>
              </div>

              <div className="pt-6">
                <Button variant="primary" size="lg" fullWidth>
                  Continue to Payment
                </Button>
                <p className="text-center text-sm text-vmota-gray-600 mt-4">
                  You will be redirected to our secure payment processor
                </p>
              </div>
            </form>
          </motion.div>

          {/* Additional Info */}
          <div className="mt-16 bg-vmota-gray-50 rounded-lg p-8">
            <h3 className="text-xl font-serif font-semibold mb-4">Membership Information</h3>
            <div className="grid md:grid-cols-2 gap-6 text-vmota-gray-700">
              <div>
                <h4 className="font-medium mb-2">Tax Deductibility</h4>
                <p className="text-sm">
                  VMOTA is a 501(c)(3) nonprofit organization. Your membership is tax-deductible to the extent allowed by law.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Gift Memberships</h4>
                <p className="text-sm">
                  Memberships make wonderful gifts! Purchase a gift membership online or call us for assistance.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Corporate Memberships</h4>
                <p className="text-sm">
                  We offer special membership packages for businesses. Contact us to learn about corporate partnership opportunities.
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">Questions?</h4>
                <p className="text-sm">
                  Call us at (619) 546-4872 or email membership@vmota.org for assistance with your membership.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}