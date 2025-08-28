// PremiumDataTable.tsx
const LeaderboardTable = ({ data }) => {
    return (
      <div className="relative">
        {/* Header */}
        <div className="px-12 py-6 border-b border-neutral-900">
          <h3 className="text-neutral-400 text-xs font-medium tracking-[0.2em] uppercase">
            Full Rankings
          </h3>
        </div>
  
        {/* Table */}
        <div className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-neutral-500 uppercase tracking-wider">
                <th className="px-12 py-4 text-left font-medium">Rank</th>
                <th className="px-6 py-4 text-left font-medium">Name</th>
                <th className="px-6 py-4 text-right font-medium">Revenue</th>
                <th className="px-6 py-4 text-right font-medium">Units</th>
                <th className="px-6 py-4 text-right font-medium">Trend</th>
                <th className="px-6 py-4 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {data.map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      delay: index * 0.05,
                      duration: 0.3
                    }}
                    className="border-t border-neutral-900/50 hover:bg-noir-900/30 transition-colors duration-200"
                  >
                    <td className="px-12 py-6">
                      <RankIndicator rank={item.rank} />
                    </td>
                    <td className="px-6 py-6">
                      <div>
                        <p className="text-neutral-100 font-medium">
                          {item.name}
                        </p>
                        <p className="text-neutral-500 text-xs mt-1">
                          {item.department}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <span className="text-neutral-100 font-mono">
                        {formatCurrency(item.revenue)}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <span className="text-neutral-300 font-mono">
                        {item.units}
                      </span>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <TrendIndicator value={item.trend} />
                    </td>
                    <td className="px-6 py-6 text-right">
                      <StatusBadge status={item.status} />
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>
    )
  }
  
  // Minimalist Rank Indicator
  const RankIndicator = ({ rank }) => {
    if (rank === 1) {
      return (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-gold/20 to-accent-gold/5 border border-accent-gold/30 flex items-center justify-center">
          <span className="text-accent-gold text-xs font-semibold">1</span>
        </div>
      )
    }
    
    return (
      <span className="text-neutral-400 font-mono text-sm">
        {rank.toString().padStart(2, '0')}
      </span>
    )
  }
  
  // Subtle Trend Sparkline
  const TrendIndicator = ({ value }) => {
    return (
      <div className="inline-flex items-center gap-2">
        <MiniSparkline data={value} />
        <span className={`text-xs font-mono ${
          value[value.length - 1] > value[0] 
            ? 'text-neutral-400' 
            : 'text-neutral-500'
        }`}>
          {value[value.length - 1] > value[0] ? '+' : '-'}
          {Math.abs(value[value.length - 1] - value[0]).toFixed(1)}%
        </span>
      </div>
    )
  }