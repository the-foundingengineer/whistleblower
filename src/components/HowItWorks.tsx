import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Upload, Bot, Zap, Unlock, BarChart3 } from 'lucide-react'

const steps = [
    {
        number: 1,
        icon: Upload,
        title: 'Submit',
        description: 'Encrypt evidence client-side. Upload to IPFS. Store hash on-chain.',
    },
    {
        number: 2,
        icon: Bot,
        title: 'AI Evaluates',
        description: 'Agent scores authenticity, urgency, and public interest automatically.',
    },
    {
        number: 3,
        icon: Zap,
        title: 'Agent Pays',
        description: 'If score >70, x402 triggers journalist access payment autonomously.',
    },
    {
        number: 4,
        icon: Unlock,
        title: 'Access Granted',
        description: 'Journalist decrypts evidence. Verifies story. Prepares publication.',
    },
    {
        number: 5,
        icon: BarChart3,
        title: 'Reputation Updates',
        description: 'On-chain scores update for both source and journalist. Trust grows.',
    },
]

export default function HowItWorks() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    return (
        <section
            ref={ref}
            className="relative py-32 overflow-hidden"
            style={{
                background:
                    'linear-gradient(135deg, rgba(0, 217, 255, 0.06) 0%, rgba(139, 92, 246, 0.06) 100%)',
            }}
        >
            {/* Ambient background */}
            <div className="absolute top-0 left-1/3 w-[32rem] h-[32rem] bg-[#00D9FF]/10 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute bottom-0 right-1/3 w-[32rem] h-[32rem] bg-[#8B5CF6]/10 blur-[140px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        Trustless by{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6]">
                            Design
                        </span>
                    </h2>

                    <p className="mt-6 text-lg text-white/60">
                        A simple flow that protects sources, empowers journalists, and removes middlemen entirely.
                    </p>
                </motion.div>

                {/* Steps */}
                <div className="mt-24 flex flex-col gap-16">
                    {steps.map((step, index) => {
                        const offset = index % 2 === 0 ? 'lg:self-start' : 'lg:self-end'

                        return (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 40 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className={`w-full max-w-xl ${offset}`}
                            >
                                <div className="group relative">
                                    {/* Glow */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl" />

                                    <div className="relative rounded-3xl p-8 bg-white/5 backdrop-blur-xl border border-white/10 group-hover:border-[#00D9FF]/30 transition-all duration-300">
                                        <div className="flex items-start gap-6">
                                            {/* Step number */}
                                            <div className="flex-shrink-0">
                                                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00D9FF] to-[#8B5CF6] flex items-center justify-center text-white font-bold">
                                                    {step.number}
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div>
                                                <div className="mb-3">
                                                    <step.icon className="w-8 h-8 text-[#00D9FF]" strokeWidth={1.5} />
                                                </div>
                                                <h3 className="text-xl font-semibold text-white">
                                                    {step.title}
                                                </h3>
                                                <p className="mt-3 text-white/60 leading-relaxed">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
