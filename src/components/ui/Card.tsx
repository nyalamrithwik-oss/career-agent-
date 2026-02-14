interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className = '', hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-xl ${hover ? 'hover:bg-white/15 hover:border-white/30 cursor-pointer transition-all hover:scale-[1.02]' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
