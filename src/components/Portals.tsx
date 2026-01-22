import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight, Shield, Newspaper, Globe } from 'lucide-react'

const portals = [
    {
        icon: Shield,
        title: 'Submit Evidence',
        description: 'Encrypted. Anonymous. Compensated. Your submission is protected from the moment you hit submit.',
        buttonText: 'Get Started',
        accent: '#00D9FF',
        href: '/whistleblower',
    },
    {
        icon: Newspaper,
        title: 'Browse Submissions',
        description: 'Access verified tips. Pay with x402. Build your reputation through published investigations.',
        buttonText: 'View Dashboard',
        accent: '#8B5CF6',
        href: '/browse',
    },
    {
        icon: Globe,
        title: 'Explore Data',
        description: 'Transparency through on-chain verification. See agent decisions, payments, and reputation scores in real-time.',
        buttonText: 'View Stats',
        accent: '#F59E0B',
        href: '/explorer',
    },
]

export default function Portals() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section
            className="py-24 relative"
            style={{
                background: 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.15) 0%, rgba(10, 14, 39, 1) 70%)'
            }}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-16"
                >
                    Choose Your Path
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {portals.map((portal, index) => (
                        <motion.a
                            key={portal.title}
                            href={portal.href}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            whileHover={{ y: -8 }}
                            className="relative overflow-hidden rounded-[2rem] p-8 flex flex-col items-center text-center group h-full border border-white/5 bg-white/[0.02] backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.04]"
                        >
                            {/* Hover Gradient Background */}
                            <div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{
                                    background: `radial-gradient(circle at center, ${portal.accent}15 0%, transparent 70%)`
                                }}
                            />

                            {/* Icon */}
                            <div className="mb-6 relative z-10 transform transition-transform duration-300 group-hover:scale-110">
                                <div
                                    className="w-20 h-20 rounded-2xl flex items-center justify-center border border-white/10 bg-white/5 backdrop-blur-md"
                                    style={{ borderColor: `${portal.accent}30` }}
                                >
                                    <portal.icon className="w-10 h-10" style={{ color: portal.accent }} strokeWidth={1.5} />
                                </div>
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-white mb-4 relative z-10">{portal.title}</h3>

                            {/* Description */}
                            <p className="text-white/60 mb-8 leading-relaxed text-base flex-grow relative z-10">{portal.description}</p>

                            {/* Button */}
                            <div
                                className="w-full py-4 rounded-xl font-bold text-white flex items-center justify-center gap-2 transition-all duration-300 relative z-10 overflow-hidden"
                                style={{
                                    background: `linear-gradient(135deg, ${portal.accent}cc 0%, ${portal.accent} 100%)`,
                                    boxShadow: `0 4px 20px ${portal.accent}40`
                                }}
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    {portal.buttonText}
                                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </span>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    )
}
