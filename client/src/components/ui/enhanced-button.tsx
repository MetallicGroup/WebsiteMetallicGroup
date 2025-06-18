import { useState } from "react";
import { motion } from "framer-motion";

interface EnhancedButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  className?: string;
  icon?: string;
}

export function EnhancedButton({
  children,
  onClick,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  icon
}: EnhancedButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (loading || disabled) return;

    // Ripple effect
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now(),
      x: x,
      y: y
    };

    setRipples(prev => [...prev, newRipple]);
    
    // Remove ripple after animation
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    if (onClick) onClick();
  };

  const getVariantClasses = () => {
    switch (variant) {
      case "primary":
        return "bg-mg-yellow text-mg-black border-mg-yellow";
      case "secondary":
        return "bg-mg-gray text-white border-mg-gray";
      case "outline":
        return "bg-transparent text-mg-yellow border-mg-yellow";
      default:
        return "bg-mg-yellow text-mg-black border-mg-yellow";
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case "sm":
        return "px-4 py-2 text-sm";
      case "md":
        return "px-6 py-3 text-base";
      case "lg":
        return "px-8 py-4 text-lg";
      default:
        return "px-6 py-3 text-base";
    }
  };

  return (
    <motion.button
      className={`
        relative overflow-hidden font-bold rounded-lg border-2 transition-all duration-300
        ${getVariantClasses()}
        ${getSizeClasses()}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      onClick={handleClick}
      disabled={disabled || loading}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      style={{
        filter: isHovered && !disabled ? 'drop-shadow(0 0 20px rgba(230, 178, 0, 0.6))' : 'none'
      }}
    >
      {/* Shadow Layers */}
      <div className="absolute inset-0 bg-gradient-to-r from-mg-yellow/20 to-mg-yellow/10 rounded-lg transform translate-x-1 translate-y-1 -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-mg-yellow/10 to-mg-yellow/5 rounded-lg transform translate-x-2 translate-y-2 -z-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-mg-yellow/5 to-transparent rounded-lg transform translate-x-3 translate-y-3 -z-30"></div>

      {/* Neon Glow Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-mg-yellow via-yellow-300 to-mg-yellow rounded-lg opacity-0"
        animate={{
          opacity: isHovered && !disabled ? [0, 0.3, 0] : 0,
        }}
        transition={{
          duration: 2,
          repeat: isHovered ? Infinity : 0,
          ease: "easeInOut"
        }}
      />

      {/* Neon Border Glow */}
      <motion.div
        className="absolute inset-0 rounded-lg"
        style={{
          boxShadow: isHovered && !disabled 
            ? '0 0 10px rgba(230, 178, 0, 0.5), 0 0 20px rgba(230, 178, 0, 0.3), 0 0 30px rgba(230, 178, 0, 0.2)'
            : 'none'
        }}
        animate={{
          boxShadow: isHovered && !disabled 
            ? [
                '0 0 10px rgba(230, 178, 0, 0.3)',
                '0 0 20px rgba(230, 178, 0, 0.6), 0 0 40px rgba(230, 178, 0, 0.4)',
                '0 0 10px rgba(230, 178, 0, 0.3)'
              ]
            : '0 0 0px rgba(230, 178, 0, 0)'
        }}
        transition={{
          duration: 1.5,
          repeat: isHovered ? Infinity : 0,
          ease: "easeInOut"
        }}
      />

      {/* Ripple Effects */}
      {ripples.map((ripple) => (
        <motion.div
          key={ripple.id}
          className="absolute bg-white/30 rounded-full pointer-events-none"
          style={{
            left: ripple.x - 10,
            top: ripple.y - 10,
            width: 20,
            height: 20,
          }}
          initial={{
            scale: 0,
            opacity: 1
          }}
          animate={{
            scale: 15,
            opacity: 0
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Loading State */}
      {loading && (
        <motion.div
          className="absolute inset-0 bg-mg-yellow/20 rounded-lg flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="w-6 h-6 border-2 border-mg-black border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </motion.div>
      )}

      {/* Button Content */}
      <span className="relative z-10 flex items-center justify-center space-x-2">
        {icon && !loading && (
          <motion.i 
            className={icon}
            animate={{ 
              rotate: isHovered ? [0, -5, 5, 0] : 0 
            }}
            transition={{ duration: 0.5 }}
          />
        )}
        <motion.span
          className={loading ? 'opacity-0' : 'opacity-100'}
          animate={{
            skewX: isHovered && !disabled ? [-2, 2, -2] : 0
          }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.span>
      </span>

      {/* Shine Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        style={{
          background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
          transform: 'translateX(-100%)'
        }}
        animate={{
          transform: isHovered && !disabled ? 'translateX(100%)' : 'translateX(-100%)'
        }}
        transition={{
          duration: 0.8,
          ease: "easeInOut"
        }}
      />
    </motion.button>
  );
}