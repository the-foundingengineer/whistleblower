import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Search, Filter, Shield, Clock, CheckCircle, Loader2, Lock, Unlock, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getSubmissions, type SubmissionListItem } from '../services/api'
import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { WHISTLEBLOWER_ABI } from '../lib/abi'
import { WHISTLEBLOWER_CONTRACT } from '../lib/wagmi'
import { parseEther } from 'viem'

export default function BrowseSubmissionsPage() {
    const [submissions, setSubmissions] = useState<SubmissionListItem[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [selectedSubmission, setSelectedSubmission] = useState<SubmissionListItem | null>(null)
    const [isAccessing, setIsAccessing] = useState(false)

    const { address, isConnected } = useAccount()
    const { writeContract, data: hash, isPending: isTxPending } = useWriteContract()
    const { isLoading: isConfirming, isSuccess: isConfirmed } = useWaitForTransactionReceipt({
        hash,
    })

    // Check if user is a registered journalist
    const { data: journalistProfile, refetch: refetchJournalist } = useReadContract({
        address: WHISTLEBLOWER_CONTRACT as `0x${string}`,
        abi: WHISTLEBLOWER_ABI,
        functionName: 'journalists',
        args: [address],
        query: {
            enabled: !!address
        }
    })

    const isRegistered = journalistProfile ? (journalistProfile as any)[0] : false
    // HACKATHON: Bypass approval check - treat all registered journalists as approved
    const isApproved = isRegistered // Original: journalistProfile ? (journalistProfile as any)[1] : false

    useEffect(() => {
        async function loadSubmissions() {
            try {
                const data = await getSubmissions()
                setSubmissions(data)
            } catch (err) {
                setError('Failed to load submissions')
                console.error(err)
            } finally {
                setIsLoading(false)
            }
        }
        loadSubmissions()
    }, [])

    useEffect(() => {
        if (isConfirmed) {
            setIsAccessing(false)
            refetchJournalist()
            // In a real app, we would fetch the decryption key here using the access token
        }
    }, [isConfirmed, refetchJournalist])

    const handleRegister = () => {
        writeContract({
            address: WHISTLEBLOWER_CONTRACT as `0x${string}`,
            abi: WHISTLEBLOWER_ABI,
            functionName: 'registerJournalist',
            args: ['ipfs://QmJournalistMetadata'], // Mock metadata
        })
    }

    const handleAccess = (submission: SubmissionListItem) => {
        if (!isApproved) return
        setSelectedSubmission(submission)
        setIsAccessing(true)

        // Mock fee - in production this would come from the contract
        const fee = parseEther('0.01')

        writeContract({
            address: WHISTLEBLOWER_CONTRACT as `0x${string}`,
            abi: WHISTLEBLOWER_ABI,
            functionName: 'accessSubmission',
            args: [BigInt(submission.id)],
            value: fee
        })
    }

    return (
        <div className="min-h-screen bg-[#0A0E27] text-white font-sans selection:bg-[#00D9FF]/30">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0A0E27]/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-white/70 hover:text-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                        <span>Back to Home</span>
                    </Link>
                    <div className="font-bold text-xl tracking-tight">
                        Whistleblower<span className="text-[#00D9FF]">.io</span>
                    </div>
                    <div className="w-24" /> {/* Spacer */}
                </div>
            </header>

            <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl sm:text-5xl font-bold mb-4">
                            Browse <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6]">Submissions</span>
                        </h1>
                        <p className="text-xl text-white/60 max-w-2xl">
                            Access verified whistleblower submissions.
                        </p>
                    </motion.div>

                    {/* Journalist Status Panel */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="w-full md:w-auto p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
                    >
                        {!isConnected ? (
                            <div className="flex items-center gap-3 text-white/60">
                                <Lock className="w-5 h-5" />
                                <span>Connect wallet to access</span>
                            </div>
                        ) : !isRegistered ? (
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-2 text-white/80">
                                    <Shield className="w-5 h-5 text-[#00D9FF]" />
                                    <span>Journalist Access</span>
                                </div>
                                <button
                                    onClick={handleRegister}
                                    disabled={isTxPending}
                                    className="px-4 py-2 rounded-lg bg-[#00D9FF] text-[#0A0E27] font-bold text-sm hover:bg-[#00D9FF]/90 transition-colors disabled:opacity-50"
                                >
                                    {isTxPending ? 'Registering...' : 'Register as Journalist'}
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${isApproved ? 'bg-[#00FF88]' : 'bg-yellow-500'}`} />
                                    <span className="font-medium">{isApproved ? 'Verified Journalist' : 'Pending Approval'}</span>
                                </div>
                                {!isApproved && (
                                    <p className="text-xs text-white/40 max-w-[200px]">
                                        Your account is pending approval by the DAO.
                                    </p>
                                )}
                            </div>
                        )}
                    </motion.div>
                </div>

                {/* Search & Filter */}
                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                    <div className="relative flex-grow">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                        <input
                            type="text"
                            placeholder="Search submissions..."
                            className="w-full h-12 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 focus:border-[#00D9FF] focus:outline-none focus:ring-1 focus:ring-[#00D9FF] transition-all text-white placeholder:text-white/30"
                        />
                    </div>
                    <button className="h-12 px-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex items-center gap-2 font-medium">
                        <Filter className="w-5 h-5" />
                        Filters
                    </button>
                </div>

                {/* Submissions List */}
                <div className="grid gap-6">
                    {isLoading ? (
                        <div className="flex items-center justify-center py-20">
                            <Loader2 className="w-10 h-10 text-[#00D9FF] animate-spin" />
                        </div>
                    ) : error ? (
                        <div className="text-center py-20">
                            <p className="text-white/60 mb-4">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="px-6 py-2 rounded-lg bg-[#00D9FF]/10 text-[#00D9FF] hover:bg-[#00D9FF]/20"
                            >
                                Retry
                            </button>
                        </div>
                    ) : submissions.length === 0 ? (
                        <div className="text-center py-20">
                            <Shield className="w-16 h-16 text-white/20 mx-auto mb-4" />
                            <p className="text-white/60">No submissions yet. Be the first to submit evidence!</p>
                        </div>
                    ) : submissions.map((sub, index) => (
                        <motion.div
                            key={sub.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-[#00D9FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur-xl" />

                            <div className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#00D9FF]/30 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center">
                                <div className="flex-grow">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/20">
                                            {sub.category}
                                        </span>
                                        <span className="text-xs text-white/40 flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            {sub.date}
                                        </span>
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#00D9FF] transition-colors">
                                        {sub.title}
                                    </h3>
                                    <p className="text-white/60 text-sm">
                                        {sub.description}
                                    </p>
                                </div>

                                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-center group/score relative">
                                        <div className={`text-2xl font-bold mb-1 ${sub.score >= 70 ? 'text-[#00FF88]' : 'text-yellow-500'}`}>
                                            {sub.score}
                                        </div>
                                        <div className="text-xs text-white/40 uppercase tracking-wider">Trust Score</div>

                                        {/* Tooltip */}
                                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 rounded-lg bg-black/90 border border-white/10 text-xs text-white/80 opacity-0 group-hover/score:opacity-100 transition-opacity pointer-events-none z-20">
                                            {sub.score >= 70 ? 'Verified by AI Agent' : 'Below verification threshold (<70)'}
                                        </div>
                                    </div>

                                    <div className="h-10 w-[1px] bg-white/10 hidden md:block" />

                                    <div className="flex items-center gap-2 text-[#00FF88]">
                                        <CheckCircle className="w-5 h-5" />
                                        <span className="font-medium">{sub.status}</span>
                                    </div>

                                    {sub.score >= 70 ? (
                                        <button
                                            onClick={() => handleAccess(sub)}
                                            disabled={!isApproved || isTxPending || isConfirming}
                                            className="px-6 py-2 rounded-lg bg-[#00D9FF]/10 text-[#00D9FF] font-semibold hover:bg-[#00D9FF] hover:text-[#0A0E27] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                        >
                                            {isTxPending && selectedSubmission?.id === sub.id ? (
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                            ) : (
                                                <Unlock className="w-4 h-4" />
                                            )}
                                            Access
                                        </button>
                                    ) : (
                                        <button
                                            disabled
                                            className="px-6 py-2 rounded-lg bg-white/5 text-white/30 font-semibold cursor-not-allowed flex items-center gap-2"
                                        >
                                            <Lock className="w-4 h-4" />
                                            Locked
                                        </button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </main>
        </div>
    )
}
