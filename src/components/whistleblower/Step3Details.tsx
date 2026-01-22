import { useState } from 'react'
import { Calendar, ChevronDown, Check, Lock, AlertCircle, MessageSquare } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Step3DetailsProps {
    data: any
    onChange: (data: any) => void
}

export default function Step3Details({ data, onChange }: Step3DetailsProps) {
    const [showContactInput, setShowContactInput] = useState(false)

    const handleChange = (field: string, value: any) => {
        onChange({ ...data, [field]: value })
    }

    return (
        <div className="w-full max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Provide Context</h2>
                <p className="text-white/60 max-w-xl mx-auto text-lg leading-relaxed">
                    Help journalists understand the significance.
                    <span className="text-white/40 block mt-1 text-base">Optional, but accelerates verification.</span>
                </p>
            </div>

            <div className="space-y-8">
                {/* Description */}
                <div className="group">
                    <label className="flex items-center gap-2 text-white font-bold text-lg mb-4">
                        <MessageSquare className="w-5 h-5 text-[#00D9FF]" />
                        What's happening?
                    </label>
                    <div className="relative">
                        <textarea
                            value={data.description || ''}
                            onChange={(e) => handleChange('description', e.target.value)}
                            placeholder="Describe the situation, key players involved, timeline of events, and why this matters..."
                            className="w-full h-64 bg-[#0F1629]/50 border border-white/10 rounded-2xl p-6 text-lg text-white placeholder-white/20 focus:border-[#00D9FF] focus:bg-[#0F1629] focus:shadow-[0_0_30px_rgba(0,217,255,0.1)] outline-none transition-all resize-y leading-relaxed"
                            maxLength={2000}
                        />
                        <div className="absolute bottom-4 right-6 text-xs font-mono text-white/30 bg-black/20 px-2 py-1 rounded">
                            {(data.description?.length || 0)} / 2000
                        </div>
                    </div>
                </div>

                {/* Date Picker & Urgency */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="group">
                        <label className="block text-white/80 font-medium mb-3 ml-1">
                            When did this occur?
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                value={data.date || ''}
                                onChange={(e) => handleChange('date', e.target.value)}
                                className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white focus:border-[#00D9FF] focus:bg-white/[0.05] outline-none transition-all [color-scheme:dark] cursor-pointer hover:border-white/20"
                            />
                            <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                        </div>
                    </div>

                    <div className="group">
                        <label className="block text-white/80 font-medium mb-3 ml-1">
                            How urgent is this?
                        </label>
                        <div className="relative">
                            <select
                                value={data.urgency || ''}
                                onChange={(e) => handleChange('urgency', e.target.value)}
                                className="w-full h-14 bg-white/[0.03] border border-white/10 rounded-xl px-5 text-white appearance-none focus:border-[#00D9FF] focus:bg-white/[0.05] outline-none transition-all cursor-pointer hover:border-white/20"
                            >
                                <option value="" disabled>Select urgency level</option>
                                <option value="low">Low - Can wait weeks</option>
                                <option value="moderate">Moderate - Review soon</option>
                                <option value="high">High - Time-sensitive</option>
                                <option value="critical">Critical - Immediate action</option>
                            </select>
                            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none" />
                        </div>
                    </div>
                </div>

                {/* Contact Preferences */}
                <div className="pt-10 mt-10 border-t border-white/5">
                    <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#00FF88]/10 flex items-center justify-center">
                            <Lock className="w-4 h-4 text-[#00FF88]" />
                        </div>
                        Secure Contact
                    </h3>

                    <div className="space-y-5">
                        <label className="flex items-start gap-4 cursor-pointer group p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5">
                            <div className="relative mt-1">
                                <input
                                    type="checkbox"
                                    checked={showContactInput}
                                    onChange={(e) => setShowContactInput(e.target.checked)}
                                    className="peer sr-only"
                                />
                                <div className="w-6 h-6 border-2 border-white/20 rounded-lg bg-transparent peer-checked:bg-[#00FF88] peer-checked:border-[#00FF88] transition-all" />
                                <Check className="absolute inset-0 w-6 h-6 text-[#0A0E27] opacity-0 peer-checked:opacity-100 transition-opacity p-0.5" />
                            </div>
                            <div>
                                <span className="text-white font-medium block mb-1 group-hover:text-[#00FF88] transition-colors">
                                    Provide a secure contact method
                                </span>
                                <span className="text-sm text-white/50 block leading-relaxed">
                                    Allows journalists to verify your identity or ask follow-up questions.
                                    Highly recommended for high-stakes submissions.
                                </span>
                            </div>
                        </label>

                        <AnimatePresence>
                            {showContactInput && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                    animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                    className="overflow-hidden pl-4 md:pl-14"
                                >
                                    <div className="bg-[#00FF88]/5 border border-[#00FF88]/20 p-6 rounded-2xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-[#00FF88]/10 rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                                        <h4 className="font-bold text-white text-sm mb-4 flex items-center gap-2">
                                            <AlertCircle className="w-4 h-4 text-[#00FF88]" />
                                            Encrypted Contact Channel
                                        </h4>

                                        <input
                                            type="text"
                                            value={data.contact || ''}
                                            onChange={(e) => handleChange('contact', e.target.value)}
                                            placeholder="ProtonMail, Signal, or Telegram handle"
                                            className="w-full h-14 bg-[#0A0E27] border border-white/10 rounded-xl px-5 text-white placeholder-white/30 focus:border-[#00FF88] focus:shadow-[0_0_20px_rgba(0,255,136,0.1)] outline-none transition-all"
                                        />
                                        <p className="text-xs text-white/40 mt-3 flex items-center gap-1.5">
                                            <Lock className="w-3 h-3" />
                                            End-to-end encrypted. Only accessible by the journalist who accepts your case.
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <label className="flex items-start gap-4 cursor-pointer group p-4 rounded-xl hover:bg-white/[0.02] transition-colors border border-transparent hover:border-white/5">
                            <div className="relative mt-1">
                                <input type="checkbox" className="peer sr-only" />
                                <div className="w-6 h-6 border-2 border-white/20 rounded-lg bg-transparent peer-checked:bg-[#00FF88] peer-checked:border-[#00FF88] transition-all" />
                                <Check className="absolute inset-0 w-6 h-6 text-[#0A0E27] opacity-0 peer-checked:opacity-100 transition-opacity p-0.5" />
                            </div>
                            <span className="text-white/70 group-hover:text-white transition-colors pt-0.5">
                                Notify me when a journalist accesses this submission
                            </span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    )
}
