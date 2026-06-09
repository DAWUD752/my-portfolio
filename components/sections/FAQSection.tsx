"use client";

import React, { useState } from 'react';
import { Section } from '../layout/Section';
import { AccordionItem } from '../ui/AccordionItem';
import { faqData } from '@/data/faq';
import { motion } from 'framer-motion';

export const FAQSection = () => {
  const [openId, setOpenId] = useState<string>(faqData[0]?.id);

  const handleToggle = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <Section 
      id="faq" 
      title="Pertanyaan Umum (FAQ)" 
      subtitle="Jawaban dari pertanyaan yang sering ditanyakan oleh klien."
    >
      <div className="max-w-3xl mx-auto">
        {faqData.map((faq, index) => (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <AccordionItem
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === faq.id}
              onClick={() => handleToggle(faq.id)}
            />
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
