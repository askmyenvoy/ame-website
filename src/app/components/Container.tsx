import type { ReactNode } from 'react';

type ContainerProps = {
  width?: 'story' | 'read';
  className?: string;
  children: ReactNode;
};

export default function Container({ width = 'story', className = '', children }: ContainerProps) {
  const widthClass = width === 'read' ? 'container-read' : 'container-story';
  return <div className={className ? `${widthClass} ${className}` : widthClass}>{children}</div>;
}
