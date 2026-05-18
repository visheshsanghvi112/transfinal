import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { UseLenis } from '../lib/scroll';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const { theme, toggleTheme } = useTheme();
  UseLenis();

  return (
    <div className={cn(
      "min-h-screen font-sans selection:bg-app-text-primary selection:text-app-bg transition-colors duration-700", 
      theme === 'dark' ? 'dark' : 'light'
    )}>
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <main className="bg-app-bg">
        {children}
        <Footer />
      </main>
    </div>
  );
};
