import { useEffect } from 'react'
import { Wallet, Check, RefreshCw, Shield, Zap } from 'lucide-react'
import { useConnect, useAccount, useDisconnect } from 'wagmi'

interface Step4PaymentProps {
    data: any
    onChange: (data: any) => void
}

export default function Step4Payment({ data, onChange }: Step4PaymentProps) {
    const { connectors, connect, isPending } = useConnect()
    const { address, isConnected } = useAccount()
    const { disconnect } = useDisconnect()

    // Sync wallet address to form data
    useEffect(() => {
        if (isConnected && address) {
            onChange({ ...data, wallet: address })
        }
    }, [isConnected, address])

    // Mock fee options
    const fees = [
        { id: 'standard', label: 'Standard', amount: '0.05', time: '~5 mins' },
        { id: 'fast', label: 'Fast', amount: '0.1', time: '~1 min' },
        { id: 'instant', label: 'Instant', amount: '0.2', time: '<10 secs' }
    ]

    const handleConnect = () => {
        // Use injected (MetaMask) connector
        const injected = connectors.find(c => c.id === 'injected')
        if (injected) {
            connect({ connector: injected })
        }
    }

    const handleDisconnect = () => {
        disconnect()
        onChange({ ...data, wallet: null })
    }

    // Truncate address for display
    const displayAddress = address
        ? `${address.slice(0, 6)}...${address.slice(-4)}`
        : null

    return (
        <div className="w-full max-w-3xl mx-auto space-y-8">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-4">Payment Setup</h2>
                <p className="text-white/60">Configure how you receive your reward. Anonymous & Secure.</p>
            </div>

            {/* Wallet Connection Card */}
            <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#00D9FF] to-[#00FF88] rounded-2xl opacity-30 blur group-hover:opacity-50 transition duration-500"></div>
                <div className="relative bg-[#0A0E27]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 overflow-hidden">
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D9FF]/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                    <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/20">
                                    <Wallet className="w-6 h-6 text-[#00D9FF]" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white">Connect Wallet</h3>
                                    <p className="text-sm text-white/50">Supported: MetaMask, Phantom, WalletConnect</p>
                                </div>
                            </div>

                            {isConnected && displayAddress ? (
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-[#00FF88] bg-[#00FF88]/10 px-3 py-1.5 rounded-lg w-fit text-sm font-medium">
                                        <div className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
                                        Wallet Connected
                                    </div>
                                    <div className="font-mono text-lg text-white/90 tracking-wider bg-black/30 px-4 py-3 rounded-xl border border-white/5 flex items-center justify-between">
                                        {displayAddress}
                                        <button
                                            onClick={handleDisconnect}
                                            className="text-xs text-white/40 hover:text-white transition-colors"
                                        >
                                            Disconnect
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-white/60 leading-relaxed">
                                    Connect your crypto wallet to receive the access fee directly.
                                    Smart contracts ensure instant settlement without intermediaries.
                                </p>
                            )}
                        </div>

                        {/* Action Button */}
                        {!isConnected && (
                            <button
                                onClick={handleConnect}
                                disabled={isPending}
                                className="relative px-8 py-4 bg-white text-[#0A0E27] font-bold rounded-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all disabled:opacity-70 disabled:cursor-not-allowed min-w-[180px]"
                            >
                                {isPending ? (
                                    <span className="flex items-center gap-2">
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                        Connecting...
                                    </span>
                                ) : (
                                    'Connect Now'
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Fee Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {fees.map((fee) => (
                    <button
                        key={fee.id}
                        onClick={() => onChange({ ...data, fee: fee.amount })}
                        className={`relative p-6 rounded-xl border text-left transition-all duration-300 ${data.fee === fee.amount
                            ? 'bg-[#00D9FF]/10 border-[#00D9FF] shadow-[0_0_20px_rgba(0,217,255,0.15)]'
                            : 'bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]'
                            }`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <span className={`text-sm font-bold uppercase tracking-wider ${data.fee === fee.amount ? 'text-[#00D9FF]' : 'text-white/40'
                                }`}>
                                {fee.label}
                            </span>
                            {data.fee === fee.amount && (
                                <div className="w-5 h-5 rounded-full bg-[#00D9FF] flex items-center justify-center">
                                    <Check className="w-3 h-3 text-black" />
                                </div>
                            )}
                        </div>
                        <div className="text-2xl font-bold text-white mb-1">
                            {fee.amount} <span className="text-sm text-white/40">ETH</span>
                        </div>
                        <div className="text-xs text-white/40 flex items-center gap-1">
                            <Zap className="w-3 h-3" /> {fee.time}
                        </div>
                    </button>
                ))}
            </div>

            {/* Info Box */}
            <div className="bg-[#0A0E27]/50 border border-white/5 rounded-xl p-6 flex gap-4">
                <Shield className="w-6 h-6 text-[#00FF88] shrink-0" />
                <div>
                    <h4 className="text-white font-bold text-sm mb-1">Zero-Knowledge Architecture</h4>
                    <p className="text-white/50 text-sm leading-relaxed">
                        Your wallet address is cryptographically decoupled from your submission using a mixer contract.
                        The journalist pays into the contract, and you withdraw anonymously.
                    </p>
                </div>
            </div>
        </div>
    )
}
