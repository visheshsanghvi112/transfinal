import { PageHeader } from '../components/PageHeader';

export const Blog = () => {
  return (
    <div className="min-h-screen">
      <PageHeader 
        category="Intelligence // Research"
        title="Institutional Blog."
        description="Daily insights into frontier technology and the shifting currents of global capital."
      />
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xl md:text-2xl font-light text-app-text-secondary leading-relaxed max-w-3xl italic">
            Deep dives into sovereign compute, the energy-to-intelligence pipeline, and the geopolitics of frontier engineering.
          </p>
        </div>
      </section>
    </div>
  );
};
