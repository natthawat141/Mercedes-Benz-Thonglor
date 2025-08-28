// TopPerformerSection.tsx
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

const TopPerformerSection = ({ data }) => {
  return (
    <motion.section 
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: tokens.animation.easeOut }}
    >
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-noir-950 via-noir-900 to-transparent opacity-50" />
      
      <div className="relative px-12 py-16">
        {/* Section label */}
        <motion.div 
          className="mb-12"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-neutral-500 text-xs font-medium tracking-[0.2em] uppercase mb-2">
            Current Leader
          </h2>
          <div className="h-px bg-gradient-to-r from-neutral-800 to-transparent w-24" />
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-12 gap-8">
          {/* Left: Name and primary metric */}
          <div className="col-span-5">
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-neutral-50 text-2xl font-light mb-2">
                {data.name}
              </h1>
              <p className="text-neutral-500 text-sm mb-8">
                Senior Sales Consultant
              </p>
              
              {/* Primary metric with large display */}
              <div className="mb-4">
                <AnimatedNumber
                  value={data.revenue}
                  className="text-6xl font-thin text-neutral-50 tracking-tight"
                  format="currency"
                />
                <p className="text-neutral-500 text-xs uppercase tracking-wider mt-2">
                  Revenue this quarter
                </p>
              </div>
            </motion.div>
          </div>

          {/* Center: Performance graph */}
          <div className="col-span-4">
            <PerformanceChart data={data.performance} minimal />
          </div>

          {/* Right: Secondary metrics */}
          <div className="col-span-3">
            <motion.div 
              className="space-y-6"
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <MetricCard
                label="Units Sold"
                value={data.units}
                change={data.unitsChange}
                minimal
              />
              <MetricCard
                label="Conversion Rate"
                value={data.conversionRate}
                change={data.conversionChange}
                format="percentage"
                minimal
              />
              <MetricCard
                label="Avg. Deal Size"
                value={data.avgDealSize}
                format="currency"
                minimal
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}

// Minimal Metric Card
const MetricCard = ({ label, value, change, format, minimal }) => {
  const isPositive = change >= 0
  
  return (
    <div className={minimal ? '' : 'p-6 bg-noir-800 rounded-lg border border-neutral-900'}>
      <p className="text-neutral-500 text-xs uppercase tracking-wider mb-2">
        {label}
      </p>
      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-light text-neutral-50">
          {formatValue(value, format)}
        </span>
        {change !== undefined && (
          <span className={`text-xs flex items-center gap-1 ${
            isPositive ? 'text-neutral-400' : 'text-neutral-500'
          }`}>
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {Math.abs(change)}%
          </span>
        )}
      </div>
    </div>
  )
}