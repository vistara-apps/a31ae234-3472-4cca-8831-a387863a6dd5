'use client';

import { Shield, Scale, BookOpen, AlertTriangle, Phone, FileText } from 'lucide-react';
import { useEffect, useState } from 'react';

const icons = [Shield, Scale, BookOpen, AlertTriangle, Phone, FileText];

export function FloatingIcons() {
  const [floatingElements, setFloatingElements] = useState<Array<{
    id: number;
    Icon: any;
    left: number;
    delay: number;
    size: number;
  }>>([]);

  useEffect(() => {
    const elements = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      Icon: icons[Math.floor(Math.random() * icons.length)],
      left: Math.random() * 100,
      delay: Math.random() * 20,
      size: 20 + Math.random() * 20,
    }));
    
    setFloatingElements(elements);
  }, []);

  return (
    <div className="floating-icons">
      {floatingElements.map(({ id, Icon, left, delay, size }) => (
        <Icon
          key={id}
          className="floating-icon"
          style={{
            left: `${left}%`,
            animationDelay: `${delay}s`,
            width: `${size}px`,
            height: `${size}px`,
          }}
        />
      ))}
    </div>
  );
}
