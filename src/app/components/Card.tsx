interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export default function Card({ children, className = '' }: CardProps) {
  return (
    <div
      className={`bg-surface-base border border-line-default rounded-lg p-8 ${className}`}
    >
      {children}
    </div>
  );
}
