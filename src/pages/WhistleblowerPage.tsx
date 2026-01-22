import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useWriteContract, useWaitForTransactionReceipt, useAccount } from 'wagmi'
import { parseEther, keccak256, toHex } from 'viem'
import SecurityBadge from '../components/whistleblower/SecurityBadge'
import ProgressStepper from '../components/whistleblower/ProgressStepper'
import Navbar from '../components/Navbar'
import Step1Category from '../components/whistleblower/Step1Category'
import Step2Upload from '../components/whistleblower/Step2Upload'
import Step3Details from '../components/whistleblower/Step3Details'
import Step4Payment from '../components/whistleblower/Step4Payment'
import Step5Review from '../components/whistleblower/Step5Review'
import { submitEvidence, confirmSubmissionOnChain } from '../services/api'
import { WHISTLEBLOWER_ABI } from '../lib/abi'
import { WHISTLEBLOWER_CONTRACT } from '../lib/wagmi'

const steps = [
    'Category',
    'Upload',
    'Details',
    'Payment',
    'Review'
]

export default function WhistleblowerPage() {
    const [currentStep, setCurrentStep] = useState(1)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitResult, setSubmitResult] = useState<{ id: string } | null>(null)
    const [formData, setFormData] = useState({
        category: null as string | null,
        files: [] as File[],
        details: {} as any,
        payment: {} as any
    })

    const { writeContractAsync } = useWriteContract()
    const { address } = useAccount()
    const [txHash, setTxHash] = useState<`0x${string}` | undefined>(undefined)

    const { isSuccess: isConfirmed, data: receipt } = useWaitForTransactionReceipt({
        hash: txHash,
    })

    // Effect to handle post-transaction confirmation
    useEffect(() => {
        if (isConfirmed && receipt && submitResult?.id) {
            const confirmOnChain = async () => {
                try {
                    console.log('Transaction confirmed, parsing logs...')
                    // Find SubmissionCreated event
                    const log = receipt.logs.find(l => l.address.toLowerCase() === WHISTLEBLOWER_CONTRACT.toLowerCase())

                    if (log) {
                        const submissionIdHex = log.topics[1]
                        if (submissionIdHex) {
                            const submissionId = BigInt(submissionIdHex).toString()
                            console.log('Found on-chain ID:', submissionId)

                            await confirmSubmissionOnChain(submitResult.id, submissionId)
                            console.log('Confirmed with Agent API')
                        }
                    }
                } catch (error) {
                    console.error('Failed to confirm on-chain:', error)
                }
            }
            confirmOnChain()
        }
    }, [isConfirmed, receipt, submitResult])

    const handleCategorySelect = (category: string) => {
        setFormData(prev => ({ ...prev, category }))
    }

    const handleFilesChange = (files: File[]) => {
        setFormData(prev => ({ ...prev, files }))
    }

    const handleDetailsChange = (details: any) => {
        setFormData(prev => ({ ...prev, details }))
    }

    const handlePaymentChange = (payment: any) => {
        setFormData(prev => ({ ...prev, payment }))
    }

    const handleSubmit = async () => {
        if (!formData.category) return

        setIsSubmitting(true)
        try {
            // 1. Upload to Agent API (Off-chain)
            console.log('Step 1: Uploading to Agent API...')
            const apiResult = await submitEvidence({
                category: formData.category,
                description: formData.details.description || '',
                date: formData.details.date || '',
                urgency: formData.details.urgency || 'moderate',
                contact: formData.details.contact,
                walletAddress: formData.payment.wallet,
                fee: formData.payment.fee,
                files: formData.files
            })
            console.log('API Upload Success:', apiResult)
            setSubmitResult({ id: apiResult.id }) // Store API ID immediately

            // 2. Submit to Smart Contract (On-chain)
            console.log('Step 2: Submitting to Smart Contract...')

            const ipfsHash = apiResult.files[0]?.ipfsHash || 'QmHash'
            const ipfsCIDHash = keccak256(toHex(ipfsHash))
            const categoryHash = keccak256(toHex(formData.category))
            const accessFee = parseEther(formData.payment.fee || '0')
            const isAnonymous = !address

            if (!address) {
                throw new Error("Wallet connection required for testnet submission")
            }

            const hash = await writeContractAsync({
                address: WHISTLEBLOWER_CONTRACT as `0x${string}`,
                abi: WHISTLEBLOWER_ABI,
                functionName: 'createSubmission',
                args: [ipfsCIDHash, categoryHash, accessFee, isAnonymous],
                value: parseEther('0.1') // Min stake
            })
            console.log('Transaction sent:', hash)
            setTxHash(hash)

        } catch (error) {
            console.error('Submission failed:', error)
            setIsSubmitting(false) // Only stop submitting on error, otherwise wait for effect
        }
    }

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <Step1Category
                        selectedCategory={formData.category}
                        onSelect={handleCategorySelect}
                    />
                )
            case 2:
                return <Step2Upload onFilesChange={handleFilesChange} />
            case 3:
                return (
                    <Step3Details
                        data={formData.details}
                        onChange={handleDetailsChange}
                    />
                )
            case 4:
                return (
                    <Step4Payment
                        data={formData.payment}
                        onChange={handlePaymentChange}
                    />
                )
            case 5:
                return (
                    <Step5Review
                        formData={formData}
                        onSubmit={handleSubmit}
                        isSubmitting={isSubmitting}
                        submitResult={submitResult}
                        txHash={txHash}
                    />
                )
            default:
                return (
                    <div className="glass-card p-8 rounded-2xl border border-white/10 min-h-[400px] flex items-center justify-center">
                        <p className="text-white/40">Step {currentStep} Content Coming Soon</p>
                    </div>
                )
        }
    }

    return (
        <div className="min-h-screen bg-[#0A0E27] text-white relative overflow-hidden selection:bg-[#00FF88]/30">
            {/* Ambient Background */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-[#00D9FF]/10 rounded-full blur-[120px] pointer-events-none -z-10" />
            <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-[#00FF88]/5 rounded-full blur-[100px] pointer-events-none -z-10" />

            <Navbar />
            <SecurityBadge />

            <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-[#00D9FF] mb-6"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D9FF] opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00D9FF]"></span>
                        </span>
                        End-to-End Encrypted
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold mb-6 tracking-tight"
                    >
                        Secure Submission Portal
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed"
                    >
                        Submit evidence anonymously. Your safety is our priority.
                        All data is encrypted locally before it ever leaves your device.
                    </motion.p>
                </div>

                <ProgressStepper currentStep={currentStep} steps={steps} />

                {/* Step Content */}
                <div className="mt-8 min-h-[500px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentStep}
                            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            {renderStep()}
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between mt-16 max-w-4xl mx-auto pt-8 border-t border-white/5">
                        <button
                            onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                            disabled={currentStep === 1}
                            className="group flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-white/50 hover:text-white hover:bg-white/5 disabled:opacity-0 disabled:pointer-events-none transition-all"
                        >
                            <span>←</span> Back
                        </button>

                        <button
                            onClick={() => setCurrentStep(prev => Math.min(5, prev + 1))}
                            disabled={currentStep === 1 && !formData.category}
                            className="group relative px-8 py-4 rounded-xl font-bold text-[#0A0E27] bg-gradient-to-r from-[#00D9FF] to-[#00FF88] hover:shadow-[0_0_30px_rgba(0,217,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none transition-all overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {currentStep === 5 ? 'Submit Evidence' : 'Next Step'} <span>→</span>
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    )
}
