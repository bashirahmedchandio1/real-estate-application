"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const team = [
  {
    name: 'Ahmed Al-Mansoori',
    title: 'Founder & CEO',
    bio: 'Visionary leader with 20+ years in luxury real estate',
    avatar: 'https://ui-avatars.com/api/?name=Ahmed+Al-Mansoori&size=200&background=D4AF37&color=000&bold=true'
  },
  {
    name: 'Sarah Mitchell',
    title: 'Chief Operating Officer',
    bio: 'Strategic operations expert driving global expansion',
    avatar: 'https://ui-avatars.com/api/?name=Sarah+Mitchell&size=200&background=D4AF37&color=000&bold=true'
  },
  {
    name: 'Omar Hassan',
    title: 'Head of Luxury Sales',
    bio: 'Elite property specialist serving UHNW clients',
    avatar: 'https://ui-avatars.com/api/?name=Omar+Hassan&size=200&background=D4AF37&color=000&bold=true'
  },
  {
    name: 'Elena Rodriguez',
    title: 'Director of International Markets',
    bio: 'Global market strategist and relationship builder',
    avatar: 'https://ui-avatars.com/api/?name=Elena+Rodriguez&size=200&background=D4AF37&color=000&bold=true'
  },
  {
    name: 'James Thompson',
    title: 'Chief Technology Officer',
    bio: 'Innovation leader transforming real estate technology',
    avatar: 'https://ui-avatars.com/api/?name=James+Thompson&size=200&background=D4AF37&color=000&bold=true'
  }
];

export default function LeadershipTeam() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Meet the Visionaries
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The exceptional leaders driving Wonre&apos;s mission of excellence in luxury real estate
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {team.map((member, index) => (
            <Card
              key={index}
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-500"
            >
              <CardContent className="p-6 text-center">
                <div className="relative w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={member.avatar}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-blue-600 font-medium mb-2">
                  {member.title}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}