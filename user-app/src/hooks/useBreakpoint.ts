import { useState, useEffect } from 'react';

export const useBreakpoint = () => {
  const [variant, setVariant] = useState<'desktop' | 'mobile'>(
    window.innerWidth <= 768 ? 'mobile' : 'desktop'
  );

  useEffect(() => {
    const handleResize = () => {
      setVariant(window.innerWidth <= 768 ? 'mobile' : 'desktop');
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return variant;
};