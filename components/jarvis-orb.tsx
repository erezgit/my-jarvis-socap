'use client';

export function JarvisOrb({ size = "medium" }: { size?: "small" | "medium" | "large" }) {
  const sizeClasses = {
    small: "w-5 h-5",
    medium: "w-24 h-24",
    large: "w-32 h-32"
  };

  const dotSizes = {
    small: "w-1 h-1",
    medium: "w-4 h-4",
    large: "w-6 h-6"
  };

  return (
    <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
      {/* Animated gradient background */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div className="absolute inset-0 animate-gradient-shift">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-cyan-600 opacity-90" />
        </div>
      </div>
      
      {/* Breathing animation overlay */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-300 to-blue-400 animate-pulse opacity-60" />
      
      {/* Inner glow */}
      <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white/30 to-transparent" />
      
      {/* Center dot */}
      <div className={`relative ${dotSizes[size]} rounded-full bg-white/80 animate-pulse`} />
    </div>
  );
}