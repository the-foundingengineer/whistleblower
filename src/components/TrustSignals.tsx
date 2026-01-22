import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { ExternalLink } from 'lucide-react'

const stats = [
    { value: 247, suffix: '', label: 'Submissions Processed' },
    { value: 12.4, prefix: '$', suffix: 'K', label: 'Paid to Sources' },
    { value: 89, suffix: '%', label: 'Agent Approval Rate' },
    { value: 1, prefix: '< ', suffix: 's', label: 'Settlement Time' },
]

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return

        let startTime: number
        const duration = 2000
        const startValue = 0

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp
            const progress = Math.min((timestamp - startTime) / duration, 1)
            const easeProgress = 1 - Math.pow(1 - progress, 3) // Ease out cubic
            setCount(startValue + (value - startValue) * easeProgress)

            if (progress < 1) {
                requestAnimationFrame(animate)
            }
        }

        requestAnimationFrame(animate)
    }, [isInView, value])

    const displayValue = Number.isInteger(value) ? Math.round(count) : count.toFixed(1)

    return (
        <span ref={ref}>
            {prefix}{displayValue}{suffix}
        </span>
    )
}

export default function TrustSignals() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section className="relative py-32 bg-[#0A0E27] overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#00D9FF]/5 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-6">
                        Built in Public.{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00FF88]">
                            Verified On-Chain.
                        </span>
                    </h2>
                    <p className="text-lg text-white/60 max-w-2xl mx-auto">
                        Real-time transparency. Every submission, payment, and verification is recorded on the blockchain.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-[#00D9FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl" />

                            <div className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-[#00D9FF]/30 transition-all duration-300 group-hover:-translate-y-1 text-center">
                                <div className="text-4xl sm:text-5xl font-black text-white mb-3 tracking-tight">
                                    <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-white/70 group-hover:from-[#00D9FF] group-hover:to-[#00FF88] transition-all duration-300">
                                        <AnimatedNumber value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                                    </span>
                                </div>
                                <div className="text-sm text-white/60 font-medium uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Action Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-8"
                >
                    <a
                        href="#"
                        className="group flex items-center gap-3 px-6 py-3 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] font-semibold hover:bg-[#00D9FF]/20 transition-all duration-300"
                    >
                        <span>View Live Contract</span>
                        <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                    <a
                        href="#"
                        className="group flex items-center gap-3 px-6 py-3 rounded-full border border-white/10 text-white/70 font-semibold hover:text-white hover:border-white/30 transition-all duration-300"
                    >
                        <span>Read Audit Report</span>
                        <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
