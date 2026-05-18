import { PageHeader } from '../components/PageHeader';
import { Mail, Globe, MapPin } from 'lucide-react';

export const ContactUs = () => {
  return (
    <div className="min-h-screen">
      <PageHeader 
        category="Connect // Partner"
        title="Contact Us."
        description="Initiate a mandate or explore a strategic partnership across our global corridors."
      />
      <section className="py-20 md:py-32 bg-app-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            <div className="p-8 md:p-12 border border-app-border rounded-3xl space-y-6">
              <Mail className="text-app-accent" size={32} />
              <h3 className="text-2xl font-display font-medium italic">Email</h3>
              <p className="text-app-text-secondary font-light">Direct mandates to:<br /> partner@transventure.cap</p>
            </div>
            <div className="p-8 md:p-12 border border-app-border rounded-3xl space-y-6">
              <Globe className="text-app-accent" size={32} />
              <h3 className="text-2xl font-display font-medium italic">Offices</h3>
              <p className="text-app-text-secondary font-light">San Francisco, Tokyo, Abu Dhabi, Riyadh</p>
            </div>
            <div className="p-8 md:p-12 border border-app-border rounded-3xl space-y-6">
              <MapPin className="text-app-accent" size={32} />
              <h3 className="text-2xl font-display font-medium italic">Global Hub</h3>
              <p className="text-app-text-secondary font-light">Emirates Business Towers, Level 42, UAE</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
