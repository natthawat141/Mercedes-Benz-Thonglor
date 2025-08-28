'use client'

import {useEffect, useMemo, useRef, useState, useCallback} from 'react'
import {motion, AnimatePresence, useMotionValue, useTransform} from 'framer-motion'
import {Crown, Trophy, Medal, ArrowUpRight, ArrowDownRight, Sparkles, Swords, TrendingUp, Gauge, Layers, Zap, User} from 'lucide-react'

/**
 * ──────────────────────────────────────────────────────────────────────────────
 *  Mercedes-Benz Thonglor • Premium Sales Leaderboard (Enhanced Edition)
 *  - Executive Black theme with metallic gradients, glass morphism, aurora effects
 *  - Enhanced 3D Podium with smooth rank transitions and profile images
 *  - Fully responsive design with mobile-first approach
 *  - Professional micro-interactions and animations
 * ──────────────────────────────────────────────────────────────────────────────
 */

/* =========================== Design Tokens =========================== */
const theme = {
  bg: {
    base: 'from-[#0b0b0c] via-[#09090b] to-black',
    vignette: 'bg-[radial-gradient(1000px_600px_at_80%_-10%,rgba(255,255,255,0.06),transparent_60%)]',
  },
  text: {
    primary: 'text-zinc-100',
    secondary: 'text-zinc-400',
    muted: 'text-zinc-500',
  },
  ring: 'ring-1 ring-white/10',
  border: 'border border-white/10',
  glass: 'bg-white/[0.06] backdrop-blur-xl',
  metal: {
    gold: 'bg-gradient-to-br from-[#ffdd87] via-[#ffe7b8] to-[#c9a045]',
    silver: 'bg-gradient-to-br from-[#cdd7e5] via-white to-[#9aa4b2]',
    bronze: 'bg-gradient-to-br from-[#cd7f32] via-[#e8a87c] to-[#a0522d]',
    slate: 'bg-gradient-to-br from-[#0f1115] via-[#0b0c10] to-[#0a0a0b]',
  },
}

/* =========================== Utilities =========================== */
const fmtTHB = (n) =>
  n.toLocaleString('th-TH', {style: 'currency', currency: 'THB', maximumFractionDigits: 0})
const clamp = (v, a, b) => Math.min(Math.max(v, a), b)
const rnd = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min

/* =========================== Mock Data with Profile Images =========================== */
const seedReps = [
  {
    id: 1, 
    name: 'สมชาย กิตติวงศ์', 
    revenue: 2_500_000, 
    sales: 12, 
    streak: 8, 
    lastMin: 17, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=11',
    title: 'Senior Sales Executive'
  },
  {
    id: 2, 
    name: 'วิภาวี ใจดี', 
    revenue: 1_900_000, 
    sales: 11, 
    streak: 6, 
    lastMin: 23, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=5',
    title: 'Sales Manager'
  },
  {
    id: 3, 
    name: 'อนุชา บุญมาก', 
    revenue: 1_800_000, 
    sales: 10, 
    streak: 5, 
    lastMin: 5, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=8',
    title: 'Sales Executive'
  },
  {
    id: 4, 
    name: 'ปรีชา มั่นคง', 
    revenue: 1_100_000, 
    sales: 9, 
    streak: 7, 
    lastMin: 49, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=12',
    title: 'Sales Executive'
  },
  {
    id: 5, 
    name: 'นภัสสร สุขใส', 
    revenue: 1_090_000, 
    sales: 8, 
    streak: 3, 
    lastMin: 61, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=9',
    title: 'Junior Sales Executive'
  },
  {
    id: 6, 
    name: 'ธนากร รุ่งเรือง', 
    revenue: 1_070_000, 
    sales: 7, 
    streak: 2, 
    lastMin: 72, 
    delta: 0.0,
    image: 'https://i.pravatar.cc/150?img=15',
    title: 'Sales Executive'
  },
]


/* ======================= Enhanced Particle Background ======================= */
function ParticleField() {
  const canvasRef = useRef(null)
  const rafRef = useRef(0)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const c = canvasRef.current
    const ctx = c.getContext('2d', { alpha: true })
    const resize = () => {
      c.width = innerWidth * 2
      c.height = innerHeight * 2
      c.style.width = '100%'; c.style.height = '100%'
      ctx.setTransform(1,0,0,1,0,0); ctx.scale(2,2)
    }
    resize()

    const parts = Array.from({ length: 90 }).map(() => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.4 + 0.4,
      a: 0.10 + Math.random() * 0.15
    }))

    const draw = () => {
      ctx.clearRect(0,0,innerWidth,innerHeight)
      parts.forEach(p => {
        p.x += p.vx; p.y += p.vy
        const dx = p.x - mouse.current.x, dy = p.y - mouse.current.y
        const d = Math.hypot(dx, dy)
        if (d < 120) { p.vx += dx/3000; p.vy += dy/3000 }
        if (p.x < -50) p.x = innerWidth + 50
        if (p.x > innerWidth + 50) p.x = -50
        if (p.y < -50) p.y = innerHeight + 50
        if (p.y > innerHeight + 50) p.y = -50

        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 12)
        g.addColorStop(0, `rgba(255,255,255,${p.a})`)
        g.addColorStop(1, 'transparent')
        ctx.fillStyle = g
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 12, 0, Math.PI*2); ctx.fill()
      })
      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    const onMove = e => {
      const r = c.getBoundingClientRect()
      mouse.current.x = (e.clientX - r.left) / r.width * innerWidth
      mouse.current.y = (e.clientY - r.top) / r.height * innerHeight
    }
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove)
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-55 mix-blend-screen" />
}

/* ============================ Enhanced Aurora ============================ */
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* top silver sweep */}
      <motion.div
        className="absolute -top-40 left-0 h-[70vh] w-[90vw] blur-[110px]"
        style={{
          background:
            'radial-gradient(800px 400px at 20% 20%, rgba(255,255,255,0.14), transparent), radial-gradient(900px 500px at 70% 10%, rgba(255,255,255,0.10), transparent)',
        }}
        animate={{ x: ['-4%', '6%', '-2%'], y: ['0%', '3%', '0%'] }}
        transition={{ duration: 20, ease: 'easeInOut', repeat: Infinity }}
      />
      {/* bottom platinum sheen */}
      <motion.div
        className="absolute bottom-[-20%] right-[-10%] h-[60vh] w-[70vw] blur-[120px]"
        style={{
          background:
            'radial-gradient(600px 400px at 80% 60%, rgba(255,255,255,0.10), transparent), radial-gradient(800px 500px at 30% 60%, rgba(255,255,255,0.08), transparent)',
        }}
        animate={{ x: ['6%', '-3%', '4%'], y: ['0%', '-3%', '0%'] }}
        transition={{ duration: 24, ease: 'easeInOut', repeat: Infinity }}
      />
    </div>
  )
}


/* ============================ Enhanced 3D Podium with Images ============================ */
function Podium3D({top3, onHover}) {
  const heights = [200, 250, 180]
  const positions = [1, 0, 2] // Display order: 2nd, 1st, 3rd
  const labels = ['2', '1', '3']
  const metals = [theme.metal.silver, theme.metal.gold, theme.metal.bronze]
  
  const orderedTop3 = [top3[1], top3[0], top3[2]].filter(Boolean)

  return (
    <div
      className="relative mx-auto mt-8 w-full max-w-6xl px-4 md:px-6"
      onMouseMove={onHover}
    >
      <div className="relative grid grid-cols-3 gap-2 md:gap-6 [transform-style:preserve-3d]">
        {orderedTop3.map((rep, i) => (
          <motion.div
            key={rep?.id || i}
            layout
            initial={{rotateX: 20, rotateY: 0, y: 20, opacity: 0}}
            animate={{rotateX: 12, rotateY: 0, y: 0, opacity: 1}}
            whileHover={{rotateX: 5, y: -10, scale: 1.02}}
            transition={{
              layout: {type: 'spring', stiffness: 300, damping: 30},
              default: {type: 'spring', stiffness: 200, damping: 20},
            }}
            className="relative"
            style={{zIndex: i === 1 ? 3 : 2}}
          >
            {/* Trophy Icon */}
            <motion.div
              initial={{y: -20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.2 + i * 0.1}}
              className="absolute -top-16 left-1/2 -translate-x-1/2 z-10"
            >
              <div
                className={`h-12 w-12 md:h-14 md:w-14 ${metals[i]} rounded-full ${theme.ring} grid place-items-center shadow-2xl`}
                style={{boxShadow: '0 20px 40px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.5)'}}
              >
                {i === 1 ? (
                  <Crown className="w-6 h-6 md:w-7 md:h-7 text-amber-900" />
                ) : i === 0 ? (
                  <Trophy className="w-5 h-5 md:w-6 md:h-6 text-slate-700" />
                ) : (
                  <Medal className="w-5 h-5 md:w-6 md:h-6 text-orange-900" />
                )}
              </div>
            </motion.div>

            {/* Profile Image */}
            <motion.div
              initial={{scale: 0.8, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              transition={{delay: 0.3 + i * 0.1}}
              className="absolute -top-8 md:-top-10 left-1/2 -translate-x-1/2 z-20"
            >
              <div className={`relative w-20 h-20 md:w-24 md:h-24 rounded-full ${metals[i]} p-[3px] shadow-2xl`}>
                {rep?.image ? (
                  <img
                    src={rep.image}
                    alt={rep.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-zinc-800 grid place-items-center">
                    <User className="w-8 h-8 md:w-10 md:h-10 text-zinc-600" />
                  </div>
                )}
                {/* Rank Badge */}
                <div className={`absolute -bottom-1 -right-1 w-8 h-8 md:w-10 md:h-10 ${metals[i]} rounded-full ${theme.ring} grid place-items-center text-sm md:text-base font-bold text-black shadow-xl`}>
                  {labels[i]}
                </div>
              </div>
            </motion.div>

            {/* Podium Block */}
            <div
              className={`relative ${theme.border} ${theme.metal.slate} rounded-t-3xl overflow-hidden mt-16 md:mt-20`}
              style={{
                height: heights[i],
                boxShadow:
                  '0 40px 100px rgba(0,0,0,0.7), inset 0 2px 0 rgba(255,255,255,0.08), inset 0 -50px 100px rgba(255,255,255,0.05)',
                background: `${theme.metal.slate}, linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.03) 50%, transparent 100%)`,
              }}
            >
              {/* Metallic accent strip */}
              <div className={`absolute top-0 left-0 right-0 h-1 ${metals[i]} opacity-80`} />
              
              {/* Name & Stats */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-5">
                <motion.div
                  initial={{y: 20, opacity: 0}}
                  animate={{y: 0, opacity: 1}}
                  transition={{delay: 0.4 + i * 0.1}}
                  className={`${theme.glass} ${theme.border} rounded-2xl p-3 md:p-4`}
                  style={{boxShadow: '0 10px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'}}
                >
                  <div className="space-y-2">
                    <div>
                      <p className="font-semibold text-sm md:text-base truncate">{rep?.name || '-'}</p>
                      <p className="text-xs text-zinc-400">{rep?.title || 'Sales Executive'}</p>
                    </div>
                    <div className="pt-2 border-t border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-zinc-400">ยอดขาย</span>
                        <span className="font-bold text-sm md:text-base">{rep?.sales || 0} คัน</span>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-xs text-zinc-400">รายได้</span>
                        <span className="font-bold text-sm md:text-base">{fmtTHB(rep?.revenue || 0)}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Glossy overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)',
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Platform base */}
      <div className="relative h-8 md:h-12 mt-0 mx-4 md:mx-8">
        <div
          className={`absolute inset-0 ${theme.metal.slate} rounded-b-3xl ${theme.border}`}
          style={{
            boxShadow: '0 20px 60px rgba(0,0,0,0.8), inset 0 -2px 0 rgba(255,255,255,0.05)',
            background: 'linear-gradient(180deg, #0a0a0b 0%, #050506 100%)',
          }}
        />
      </div>
    </div>
  )
}

/* ========================= Enhanced Leaderboard Row ========================= */
function RankBadge({rank}) {
  const getBadgeStyle = () => {
    if (rank === 1) return {bg: theme.metal.gold, text: 'text-amber-900', icon: Crown}
    if (rank === 2) return {bg: theme.metal.silver, text: 'text-slate-700', icon: Trophy}
    if (rank === 3) return {bg: theme.metal.bronze, text: 'text-orange-900', icon: Medal}
    return {bg: 'bg-zinc-900', text: 'text-zinc-200', icon: null}
  }

  const style = getBadgeStyle()
  
  return (
    <div className={`relative h-12 w-12 md:h-14 md:w-14 ${style.bg} ${theme.ring} rounded-2xl grid place-items-center font-bold shadow-lg`}>
      {style.icon && <style.icon className="absolute w-4 h-4 opacity-20" />}
      <span className={`text-lg ${style.text}`}>{rank}</span>
    </div>
  )
}

function LeaderboardRow({rep, pulse}) {
  const up = rep.delta >= 0
  
  return (
    <motion.li
      layout
      transition={{type: 'spring', stiffness: 400, damping: 30}}
      className="relative"
    >
      <div className="grid grid-cols-1 md:grid-cols-[80px_1fr_200px_160px] items-center gap-3 md:gap-5 px-4 md:px-6 py-4">
        {/* Rank & Profile */}
        <div className="flex items-center gap-4 md:gap-0 md:justify-center">
          <RankBadge rank={rep.rank} />
          
          {/* Mobile Profile Image */}
          <div className="md:hidden">
            {rep.image ? (
              <img
                src={rep.image}
                alt={rep.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white/10"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-zinc-800 grid place-items-center ring-2 ring-white/10">
                <User className="w-6 h-6 text-zinc-600" />
              </div>
            )}
          </div>
        </div>

        {/* Main Info Card */}
        <div className={`rounded-2xl ${theme.border} ${theme.glass} p-4 md:px-5 md:py-4`}>
          <div className="flex items-center justify-between gap-4">
            {/* Desktop Profile Image */}
            <div className="hidden md:block flex-shrink-0">
              {rep.image ? (
                <img
                  src={rep.image}
                  alt={rep.name}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-white/10"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-zinc-800 grid place-items-center ring-2 ring-white/10">
                  <User className="w-7 h-7 text-zinc-600" />
                </div>
              )}
            </div>
            
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-base md:text-lg truncate">{rep.name}</p>
              <p className="text-xs md:text-sm text-zinc-400">{rep.title}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs text-zinc-500">สตรีค {rep.streak} วัน</span>
                <span className="text-xs text-zinc-500">•</span>
                <span className="text-xs text-zinc-500">{rep.lastMin} นาทีที่แล้ว</span>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-xs text-zinc-400">ยอดรวม</p>
              <p className="font-bold text-lg md:text-xl">{fmtTHB(rep.revenue)}</p>
            </div>
          </div>
        </div>

        {/* Delta - Hidden on mobile, shown inline on desktop */}
        <div className="hidden md:block justify-self-end text-sm">
          <motion.div
            initial={{scale: 0.8}}
            animate={{scale: 1}}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
              up ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
            }`}
          >
            {up ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
            {up ? '+' : ''}
            {rep.delta.toFixed(1)}%
          </motion.div>
        </div>

        {/* Sales Count */}
        <div className="hidden md:block justify-self-end text-right">
          <p className="text-xs text-zinc-400">คันในเดือนนี้</p>
          <p className="font-bold text-xl">{rep.sales}</p>
        </div>
      </div>

      {/* Mobile Stats Row */}
      <div className="md:hidden flex justify-around px-4 pb-3 pt-1">
        <div className="text-center">
          <p className="text-xs text-zinc-400">การเปลี่ยนแปลง</p>
          <div className={`inline-flex items-center gap-1 mt-1 ${
            up ? 'text-emerald-300' : 'text-rose-300'
          }`}>
            {up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {up ? '+' : ''}{rep.delta.toFixed(1)}%
          </div>
        </div>
        <div className="text-center">
          <p className="text-xs text-zinc-400">ขายเดือนนี้</p>
          <p className="font-semibold mt-1">{rep.sales} คัน</p>
        </div>
      </div>

      <AnimatePresence>
        {pulse && (
          <motion.div
            key="pulse"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.6}}
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              boxShadow: '0 0 60px rgba(59,130,246,0.4), 0 0 100px rgba(147,51,234,0.2)',
            }}
          />
        )}
      </AnimatePresence>
    </motion.li>
  )
}


/* ============================ Enhanced Stats Cards ============================ */
function StatCard({icon: Icon, label, value, hint, color}) {
  return (
    <motion.div
      whileHover={{scale: 1.02, y: -2}}
      transition={{type: 'spring', stiffness: 300, damping: 20}}
      className={`rounded-2xl md:rounded-3xl ${theme.glass} ${theme.border} p-4 md:p-5`}
      style={{boxShadow: '0 10px 40px rgba(0,0,0,0.3)'}}
    >
      <div className="flex items-center justify-between">
        <div className="min-w-0 flex-1">
          <p className="text-xs md:text-sm text-zinc-400">{label}</p>
          <p className="text-xl md:text-2xl font-bold mt-1 truncate">{value}</p>
        </div>
        <div className={`h-10 w-10 md:h-12 md:w-12 rounded-2xl grid place-items-center ${color || theme.metal.slate} ${theme.ring} flex-shrink-0`}>
          <Icon className="w-5 h-5 md:w-6 md:h-6" />
        </div>
      </div>
      {hint && <p className="mt-2 text-xs text-zinc-500 line-clamp-1">{hint}</p>}
    </motion.div>
  )
}

/* ============================ Main Component ============================ */
export default function LuxuryLeaderboardPage() {
  const [reps, setReps] = useState(seedReps)
  const [overtake, setOvertake] = useState(false)
  const [pulseId, setPulseId] = useState(null)

  const ranked = useMemo(() => {
    const arr = [...reps].sort((a, b) => b.revenue - a.revenue || b.sales - a.sales)
    return arr.map((r, i) => ({...r, rank: i + 1}))
  }, [reps])

  useEffect(() => {
    const t = setInterval(() => {
      setReps((prev) => {
        const idx = rnd(0, prev.length - 1)
        const bumpRevenue = rnd(500_000, 2_500_000)
        const bumpSales = Math.random() > 0.6 ? 1 : 0
        const deltaPct = (bumpRevenue / clamp(prev[idx].revenue, 1, Infinity)) * 100

        const updated = prev.map((r, i) =>
          i === idx
            ? {
                ...r,
                revenue: r.revenue + bumpRevenue,
                sales: r.sales + bumpSales,
                lastMin: 0,
                delta: clamp(deltaPct, 0.5, 5.0),
              }
            : {...r, lastMin: clamp(r.lastMin + 3, 0, 240), delta: Math.max(0, r.delta - 0.3)},
        )

        const before = [...prev].sort((a, b) => b.revenue - a.revenue).map((r) => r.id)
        const after = [...updated].sort((a, b) => b.revenue - a.revenue).map((r) => r.id)
        
        for (let i = 0; i < 3; i++) {
          const id = after[i]
          const beforePos = before.indexOf(id)
          if (beforePos > i) {
            setOvertake(true)
            setPulseId(id)
            setTimeout(() => setOvertake(false), 2000)
            setTimeout(() => setPulseId(null), 1500)
            break
          }
        }
        
        return updated
      })
    }, 4000)
    
    return () => clearInterval(t)
  }, [])

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const rX = useTransform(tiltY, [-0.5, 0.5], [10, -10])
  const rY = useTransform(tiltX, [-0.5, 0.5], [-10, 10])
  
  const onHover = useCallback((e) => {
    const {clientX, clientY, currentTarget} = e
    const rect = currentTarget.getBoundingClientRect()
    const x = (clientX - rect.left) / rect.width - 0.5
    const y = (clientY - rect.top) / rect.height - 0.5
    tiltX.set(x)
    tiltY.set(y)
  }, [tiltX, tiltY])

const top3 = ranked.slice(0, 3)
const rest = ranked.slice(3)

return (
  <div className={`relative min-h-screen w-full bg-gradient-to-b ${theme.bg.base} ${theme.text.primary} overflow-hidden`}>
    {/* Background Layers */}
    <div className={`absolute inset-0 ${theme.bg.vignette} opacity-60`} />
    <Aurora />
    <ParticleField />

    {/* Header Section */}
    <header className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-12 pb-4 md:pb-6">
      <motion.div
        style={{rotateX: rX, rotateY: rY, transformStyle: 'preserve-3d'}}
        className="rounded-2xl md:rounded-[32px] p-4 md:p-8"
        onMouseMove={onHover}
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.6}}
      >
        <div className="grid lg:grid-cols-[1fr_auto] gap-6 md:gap-8 items-end">
          <div>
            <motion.div 
              initial={{opacity: 0, x: -20}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: 0.2}}
              className="inline-flex items-center gap-2 text-xs md:text-sm text-zinc-400 mb-2"
            >
              <Layers className="w-4 h-4 md:w-5 md:h-5" />
              <span>Mercedes-Benz Thonglor</span>
            </motion.div>
            <motion.h1 
              initial={{opacity: 0, x: -20}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: 0.3}}
              className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight"
            >
              Sales Leaderboard · Live
            </motion.h1>
            <motion.p 
              initial={{opacity: 0, x: -20}}
              animate={{opacity: 1, x: 0}}
              transition={{delay: 0.4}}
              className="mt-2 text-sm md:text-base text-zinc-400 max-w-2xl"
            >
              ระบบติดตามผลงานแบบเรียลไทม์ • 3D Podium • Smooth Transitions • Glass Morphism
            </motion.p>
          </div>
          
          {/* Stats Grid */}
          <motion.div 
            initial={{opacity: 0, scale: 0.9}}
            animate={{opacity: 1, scale: 1}}
            transition={{delay: 0.5}}
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 w-full lg:w-auto"
          >
            <StatCard 
              icon={TrendingUp} 
              label="ยอดขายรวม" 
              value={`${ranked.reduce((a, b) => a + b.sales, 0)} คัน`} 
              hint="เดือนนี้"
              color="bg-gradient-to-br from-emerald-600 to-emerald-700"
            />
            <StatCard 
              icon={Gauge} 
              label="รายได้รวม" 
              value={fmtTHB(ranked.reduce((a, b) => a + b.revenue, 0))}
              color="bg-gradient-to-br from-blue-600 to-blue-700"
            />
            <StatCard 
              icon={Swords} 
              label="การแซง" 
              value={overtake ? 'Live!' : 'รอดู'} 
              hint="อัปเดตทันที"
              color="bg-gradient-to-br from-purple-600 to-purple-700"
            />
          </motion.div>
        </div>
      </motion.div>
    </header>


    {/* 3D Podium Section */}
    <section className="relative z-10 mb-8 md:mb-12">
      <AnimatePresence mode="wait">
        <motion.div
          key={top3.map(r => r?.id).join('-')}
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: -20}}
          transition={{duration: 0.5}}
        >
          <Podium3D top3={top3} onHover={onHover} />
        </motion.div>
      </AnimatePresence>
    </section>

    {/* Main Leaderboard */}
    <main className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 pb-12 md:pb-24">
      <motion.div 
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.6}}
        className={`rounded-2xl md:rounded-[32px] ${theme.border} ${theme.glass} overflow-hidden`}
        style={{boxShadow: '0 30px 80px rgba(0,0,0,0.4)'}}
      >
        {/* Header */}
        <div className="px-4 md:px-6 py-4 md:py-5 border-b border-white/10 backdrop-blur-xl bg-white/[0.02]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 md:w-6 md:h-6 text-zinc-300" />
              <h2 className="text-base md:text-lg font-semibold">อันดับถัดไป</h2>
            </div>
            <div className="text-xs md:text-sm text-zinc-400 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              อัปเดตอัตโนมัติ
            </div>
          </div>
        </div>

        {/* List */}
        <ul className="divide-y divide-white/10">
          <AnimatePresence initial={false}>
            {rest.map((rep) => (
              <LeaderboardRow key={rep.id} rep={rep} pulse={pulseId === rep.id} />
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>

      {/* Achievement Cards */}
      <motion.div 
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.8}}
        className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
      >
        <div className={`rounded-2xl md:rounded-3xl ${theme.glass} ${theme.border} p-5 md:p-6 group hover:scale-[1.02] transition-transform`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-amber-600 to-amber-700 grid place-items-center">
              <Crown className="w-5 h-5 md:w-6 md:h-6 text-amber-100" />
            </div>
            <p className="font-semibold text-lg">Top Performer</p>
          </div>
          <p className="text-sm md:text-base text-zinc-400">
            ผู้ที่มียอดขายสูงสุดประจำเดือน พร้อมโบนัสพิเศษ
          </p>
        </div>
        
        <div className={`rounded-2xl md:rounded-3xl ${theme.glass} ${theme.border} p-5 md:p-6 group hover:scale-[1.02] transition-transform`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 grid place-items-center">
              <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-purple-100" />
            </div>
            <p className="font-semibold text-lg">Rising Star</p>
          </div>
          <p className="text-sm md:text-base text-zinc-400">
            ผู้ที่มีอัตราการเติบโตสูงสุด เทียบกับเดือนก่อน
          </p>
        </div>
        
        <div className={`rounded-2xl md:rounded-3xl ${theme.glass} ${theme.border} p-5 md:p-6 group hover:scale-[1.02] transition-transform`}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 grid place-items-center">
              <Layers className="w-5 h-5 md:w-6 md:h-6 text-emerald-100" />
            </div>
            <p className="font-semibold text-lg">Consistency King</p>
          </div>
          <p className="text-sm md:text-base text-zinc-400">
            รักษาสตรีคการขายได้ยาวนานที่สุด
          </p>
        </div>
      </motion.div>
    </main>

    {/* Bottom gradient overlay */}
    <div
      className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 md:h-60"
      style={{
        background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
      }}
    />
  </div>
)}