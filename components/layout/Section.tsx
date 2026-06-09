import React from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  id: string;
  title?: string;
  subtitle?: string;
  containerClassName?: string;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ id, title, subtitle, className, containerClassName, children, ...props }, ref) => {
    return (
      <section
        id={id}
        ref={ref}
        className={cn("py-12 md:py-20 scroll-mt-16", className)}
        {...props}
      >
        <Container className={containerClassName}>
          {(title || subtitle) && (
            <div className="mb-12 text-center max-w-3xl mx-auto">
              {title && (
                <h2 className="text-2xl md:text-[40px] font-semibold font-poppins mb-4 text-secondary">
                  {title}
                </h2>
              )}
              {subtitle && (
                <p className="text-base md:text-lg text-muted">
                  {subtitle}
                </p>
              )}
            </div>
          )}
          {children}
        </Container>
      </section>
    );
  }
);
Section.displayName = 'Section';
