"use client";

import React from 'react';
import { Section } from '../layout/Section';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { servicesData } from '@/data/services';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export const ServicesSection = () => {
  return (
    <Section 
      id="services" 
      title="Layanan Saya" 
      subtitle="Solusi digital komprehensif yang dirancang khusus untuk memenuhi kebutuhan bisnis Anda."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => {
          const Icon = service.icon;
          
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="h-full"
            >
              <Card className="h-full flex flex-col relative overflow-hidden group hover:border-primary/50">
                {service.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="accent">Paling Diminati</Badge>
                  </div>
                )}
                
                <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7" />
                </div>
                
                <h3 className="text-xl font-bold font-poppins text-secondary mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted mb-6 flex-grow">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-secondary">
                      <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-6 border-t border-border flex items-center justify-between">
                  <div className="text-sm font-medium text-muted">
                    Estimasi: <span className="text-secondary">{service.duration}</span>
                  </div>
                  <Button asChild size="sm" variant="ghost" className="px-0 hover:bg-transparent hover:text-blue-700">
                    <a 
                      href={`https://wa.me/6282260900132?text=Halo,%20saya%20tertarik%20dengan%20layanan%20${encodeURIComponent(service.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pesan Sekarang →
                    </a>
                  </Button>
                </div>
                
                {/* Subtle background fill on hover */}
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
};
