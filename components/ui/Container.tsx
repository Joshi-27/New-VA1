import React from 'react';

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide' | 'full';
}

export function Container({
  children,
  className = '',
  size = 'default',
  ...rest
}: ContainerProps) {
  const maxWidthStyle = 
    size === 'narrow' ? { maxWidth: '1080px' } :
    size === 'wide' ? { maxWidth: '1600px' } :
    size === 'full' ? { maxWidth: '100%', paddingLeft: 'var(--space-6)', paddingRight: 'var(--space-6)' } : {};

  return (
    <div 
      className={`container ${className}`} 
      style={maxWidthStyle}
      {...rest}
    >
      {children}
    </div>
  );
}
