import { FileText, Shield, DollarSign, AlertTriangle, CheckCircle, ArrowRight, Lock, Calendar, Clock, Loader2 } from 'lucide-react'


interface Step5ReviewProps {
    formData: any
    onSubmit: () => void
    isSubmitting?: boolean
    submitResult?: { id: string } | null
    txHash?: string
}

export default function Step5Review({ formData, onSubmit, isSubmitting, submitResult, txHash }: Step5ReviewProps) {
    const { details = {}, payment = {} } = formData

    const categoryTitle: Record<string, string> = {
        'financial': 'Financial Misconduct',
        'safety': 'Safety Violation',
        'privacy': 'Data Privacy Breach',
        'corruption': 'Corruption & Bribery',
        'other': 'Other Issue'
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Final Review</h2>
                <p className="text-white/60 text-lg">
                    Verify your submission details before immutable encryption.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Main Content - Left Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Evidence Card */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-white/5 rounded-lg">
                                <FileText className="w-5 h-5 text-[#00D9FF]" />
                            </div>
                            <h3 className="text-lg font-bold text-white">Evidence & Context</h3>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="text-xs font-bold text-white/40 uppercase tracking-wider block mb-2">Description</label>
                                <p className="text-white/80 leading-relaxed bg-black/20 p-4 rounded-xl border border-white/5">
                                    {details.description || 'No description provided.'}
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-wider mb-1">
                                        <Calendar className="w-3 h-3" /> Date
                                    </div>
                                    <div className="text-white font-medium">{details.date || 'Not specified'}</div>
                                </div>
                                <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                                    <div className="flex items-center gap-2 text-white/40 text-xs font-bold uppercase tracking-wider mb-1">
                                        <Clock className="w-3 h-3" /> Urgency
                                    </div>
                                    <div className="text-white font-medium capitalize">{details.urgency || 'Normal'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Encryption Visual */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-[#00FF88]/10 to-[#00D9FF]/5 border border-[#00FF88]/20 rounded-2xl p-8">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF88]/10 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <div className="relative z-10 flex items-start gap-6">
                            <div className="w-14 h-14 rounded-2xl bg-[#00FF88]/20 flex items-center justify-center shrink-0 border border-[#00FF88]/30 shadow-[0_0_30px_rgba(0,255,136,0.2)]">
                                <Lock className="w-7 h-7 text-[#00FF88]" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">Ready for Client-Side Encryption</h3>
                                <p className="text-white/70 leading-relaxed mb-4">
                                    Your data will be encrypted with a unique AES-256 key generated locally.
                                    The key is then split using Shamir's Secret Sharing and distributed to the validator network.
                                </p>
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00FF88]/10 border border-[#00FF88]/20 text-[#00FF88] text-sm font-bold">
                                    <CheckCircle className="w-4 h-4" />
                                    Encryption Module Active
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar - Right Column */}
                <div className="space-y-6">
                    {/* Category Card */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                        <div className="text-white/40 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Shield className="w-3 h-3" /> Category
                        </div>
                        <div className="text-xl font-bold text-white">
                            {categoryTitle[formData.category] || 'Not Selected'}
                        </div>
                    </div>

                    {/* Payment Card */}
                    <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                        <div className="text-white/40 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                            <DollarSign className="w-3 h-3" /> Access Fee
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">
                            {payment.fee ? `${payment.fee} ETH` : 'Free'}
                        </div>
                        <div className="text-sm text-white/50">
                            {payment.wallet ? (
                                <span className="flex items-center gap-1 text-[#00FF88]">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#00FF88]" />
                                    Wallet Connected
                                </span>
                            ) : 'No wallet connected'}
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="bg-[#FF3366]/5 border border-[#FF3366]/10 rounded-2xl p-6">
                        <div className="flex items-center gap-2 text-[#FF3366] font-bold mb-2">
                            <AlertTriangle className="w-4 h-4" />
                            Warning
                        </div>
                        <p className="text-xs text-white/60 leading-relaxed">
                            Blockchain transactions are immutable. Once submitted, this report cannot be deleted or modified.
                        </p>
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            {submitResult ? (
                <div className="w-full flex flex-col gap-4">
                    <div className="w-full h-24 bg-gradient-to-r from-[#00FF88] to-[#00D9FF] rounded-2xl font-bold text-[#0A0E27] text-2xl flex items-center justify-center gap-4">
                        <CheckCircle className="w-8 h-8" />
                        <span>Submitted! ID: {submitResult.id}</span>
                    </div>
                    {txHash && (
                        <div className="text-center">
                            <a
                                href={`https://cronos.org/explorer/testnet3/tx/${txHash}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#00D9FF] hover:text-[#00FF88] underline text-sm"
                            >
                                View Transaction: {txHash.slice(0, 10)}...{txHash.slice(-8)}
                            </a>
                        </div>
                    )}
                </div>
            ) : (
                <button
                    onClick={onSubmit}
                    disabled={isSubmitting}
                    className="group relative w-full h-24 bg-gradient-to-r from-[#00D9FF] to-[#00FF88] rounded-2xl font-bold text-[#0A0E27] text-2xl flex items-center justify-center gap-4 hover:shadow-[0_0_50px_rgba(0,217,255,0.4)] transition-all duration-300 overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative z-10 flex items-center gap-3">
                        {isSubmitting ? (
                            <>
                                <Loader2 className="w-8 h-8 animate-spin" />
                                {txHash ? 'Confirming...' : 'Submitting...'}
                            </>
                        ) : (
                            <>
                                Sign & Submit to Blockchain
                                <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                            </>
                        )}
                    </span>
                </button>
            )}
        </div>
    )
}
