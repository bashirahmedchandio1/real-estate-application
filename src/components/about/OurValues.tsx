"use client";

import { Shield, Award, Eye, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const values = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Unwavering honesty and transparency in every transaction, building trust that lasts generations.'
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Pursuing perfection in every detail, from initial consultation to final handover and beyond.'
  },
  {
    icon: Eye,
    title: 'Discretion',
    description: 'Absolute confidentiality and privacy protection for our distinguished clientele worldwide.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Pioneering new approaches to luxury real estate through technology and creative solutions.'
  }
];

export default function OurValues() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            The principles that guide every interaction and define our commitment to excellence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-blue-500/20"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">
                        {value.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}