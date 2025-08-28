// SkeletonLoader.tsx
const TableSkeleton = () => {
    return (
      <div className="animate-pulse">
        {[...Array(5)].map((_, i) => (
          <div 
            key={i}
            className="h-16 bg-gradient-to-r from-noir-900 to-noir-800 mb-px"
            style={{
              animationDelay: `${i * 100}ms`,
              animation: 'shimmer 2s infinite',
            }}
          />
        ))}
      </div>
    )
  }
  
  // CSS
  const shimmerKeyframes = `
    @keyframes shimmer {
      0% { opacity: 0.5; }
      50% { opacity: 0.8; }
      100% { opacity: 0.5; }
    }
  `