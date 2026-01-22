import { motion } from 'framer-motion'
import { ArrowRight, Shield, FileCode, Bot, Newspaper } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background Gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse at center, rgba(0, 217, 255, 0.15) 0%, rgba(10, 14, 39, 1) 70%)'
                }}
            />

            {/* Animated Grid Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div
                    className="w-full h-full"
                    style={{
                        backgroundImage: `
              linear-gradient(rgba(0, 217, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 217, 255, 0.1) 1px, transparent 1px)
            `,
                        backgroundSize: '50px 50px'
                    }}
                />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-16">
                {/* Headline */}
                <div className="max-w-4xl">
                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight mb-8 leading-[1.1]"
                        style={{ letterSpacing: '-2px' }}
                    >
                        Whistleblowing{' '}
                        <span className="gradient-text">Without Permission</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
                        className="text-lg sm:text-xl md:text-2xl text-white/70  mx-auto mb-12 leading-relaxed"
                    >
                        The first censorship-resistant platform where AI agents pay journalists
                        automatically—no platforms, no trust required.
                    </motion.p>

                </div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6 "
                >
                    {/* Primary Button */}
                    <Link to="/whistleblower">
                        <button className="group relative h-14 px-8 rounded-xl font-bold text-[#0A0E27] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-[#00D9FF]/30 min-w-[200px]">
                            <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF] to-[#00FF88]" />
                            <span className="relative flex items-center justify-center gap-2">
                                Submit Evidence
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </span>
                        </button>
                    </Link>

                    {/* Secondary Button */}
                    <Link to="/browse">
                        <button className="h-14 px-8 rounded-xl font-semibold text-white border-2 border-white/20 hover:border-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-200 min-w-[200px]">
                            Browse Submissions
                        </button>
                    </Link>

                    {/* Ghost Button */}
                    <button className="h-14 px-6 text-white/70 hover:text-[#00D9FF] font-medium transition-colors duration-200 relative group flex items-center justify-center">
                        View Stats
                        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#00D9FF] group-hover:w-full transition-all duration-200" />
                    </button>
                </motion.div>

                {/* Animated Visualization */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    className="mt-16 md:mt-24"
                >
                    <div className="relative max-w-3xl mx-auto">
                        {/* Flow Diagram */}
                        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
                            {/* Whistleblower Node */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center text-4xl border border-[#FF3366]/30">
                                    <Shield className="w-10 h-10 text-[#FF3366]" strokeWidth={1.5} />
                                </div>
                                <span className="mt-2 text-xs text-white/50 font-mono">Source</span>
                            </motion.div>

                            {/* Arrow 1 */}
                            <div className="hidden md:block w-12 h-0.5 border-t-2 border-dashed border-[#FF3366]/50" />
                            <div className="md:hidden h-8 w-0.5 border-l-2 border-dashed border-[#FF3366]/50" />

                            {/* Smart Contract Node */}
                            <motion.div
                                animate={{ rotate: [0, 5, -5, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center border border-[#8B5CF6]/30 relative">
                                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#8B5CF6]/20 to-transparent" />
                                    <FileCode className="w-10 h-10 text-[#8B5CF6]" strokeWidth={1.5} />
                                </div>
                                <span className="mt-2 text-xs text-white/50 font-mono">Contract</span>
                            </motion.div>

                            {/* Arrow 2 */}
                            <div className="hidden md:block w-12 h-0.5 border-t-2 border-dashed border-[#8B5CF6]/50" />
                            <div className="md:hidden h-8 w-0.5 border-l-2 border-dashed border-[#8B5CF6]/50" />

                            {/* AI Agent Node */}
                            <motion.div
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center border border-[#00D9FF]/30 relative">
                                    <div className="absolute inset-0 rounded-2xl animate-pulse bg-[#00D9FF]/10" />
                                    <Bot className="w-10 h-10 text-[#00D9FF]" strokeWidth={1.5} />
                                </div>
                                <span className="mt-2 text-xs text-white/50 font-mono">AI Agent</span>
                            </motion.div>

                            {/* Arrow 3 */}
                            <div className="hidden md:block w-12 h-0.5 border-t-2 border-dashed border-[#00D9FF]/50" />
                            <div className="md:hidden h-8 w-0.5 border-l-2 border-dashed border-[#00D9FF]/50" />

                            {/* Journalist Node */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                                className="flex flex-col items-center"
                            >
                                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center text-4xl border border-[#FFD60A]/30">
                                    <Newspaper className="w-10 h-10 text-[#FFD60A]" strokeWidth={1.5} />
                                </div>
                                <span className="mt-2 text-xs text-white/50 font-mono">Journalist</span>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
                >
                    <div className="w-1 h-2 rounded-full bg-white/50" />
                </motion.div>
            </motion.div>
        </section>
    )
}
