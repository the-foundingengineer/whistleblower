import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Globe, AlertTriangle } from 'lucide-react'
import { useAccount, useSwitchChain, useConnect } from 'wagmi'
import { cronosTestnet } from 'wagmi/chains'

const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Docs', href: 'https://github.com', external: true },
    { label: 'GitHub', href: 'https://github.com', external: true },
]

const languages = ['EN', 'ES', 'ZH']

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isLangOpen, setIsLangOpen] = useState(false)
    const [currentLang, setCurrentLang] = useState('EN')

    const { chainId, isConnected } = useAccount()
    const { switchChain } = useSwitchChain()
    const { connect, connectors } = useConnect()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const isWrongNetwork = isConnected && chainId !== cronosTestnet.id

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${isScrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
                {/* Logo */}
                <a href="/" className="flex items-center gap-2 group">
                    <span className="text-2xl">🕵️</span>
                    <span className="text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors duration-200">
                        ShadowDrop
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target={link.external ? '_blank' : undefined}
                            rel={link.external ? 'noopener noreferrer' : undefined}
                            className="text-white/70 hover:text-white transition-colors duration-200 text-sm font-medium relative group"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00D9FF] transition-all duration-200 group-hover:w-full" />
                        </a>
                    ))}

                    {/* Network Switcher / Wallet Status */}
                    {isWrongNetwork && (
                        <button
                            onClick={() => switchChain({ chainId: cronosTestnet.id })}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FF3366]/10 border border-[#FF3366]/20 text-[#FF3366] text-xs font-bold hover:bg-[#FF3366]/20 transition-all"
                        >
                            <AlertTriangle className="w-3 h-3" />
                            Switch to Cronos Testnet
                        </button>
                    )}

                    {isConnected && !isWrongNetwork && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00FF88]/10 border border-[#00FF88]/20 text-[#00FF88] text-xs font-bold">
                            <div className="w-2 h-2 rounded-full bg-[#00FF88] animate-pulse" />
                            Cronos Testnet
                        </div>
                    )}

                    {!isConnected && (
                        <button
                            onClick={() => connect({ connector: connectors[0] })}
                            className="px-4 py-2 rounded-lg bg-[#00D9FF] text-[#0A0E27] font-bold text-sm hover:bg-[#00D9FF]/90 transition-colors"
                        >
                            Connect Wallet
                        </button>
                    )}

                    {/* Language Selector */}
                    <div className="relative">
                        <button
                            onClick={() => setIsLangOpen(!isLangOpen)}
                            className="flex items-center gap-1 text-white/70 hover:text-white transition-colors duration-200"
                            aria-label="Select language"
                        >
                            <Globe className="w-4 h-4" />
                            <span className="text-sm">{currentLang}</span>
                        </button>
                        <AnimatePresence>
                            {isLangOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute top-full right-0 mt-2 glass-card rounded-lg py-2 min-w-[80px]"
                                >
                                    {languages.map((lang) => (
                                        <button
                                            key={lang}
                                            onClick={() => {
                                                setCurrentLang(lang)
                                                setIsLangOpen(false)
                                            }}
                                            className={`w-full px-4 py-2 text-left text-sm hover:bg-white/10 transition-colors ${lang === currentLang ? 'text-[#00D9FF]' : 'text-white/70'
                                                }`}
                                        >
                                            {lang}
                                        </button>
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-white p-2"
                    aria-label="Toggle menu"
                >
                    {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass border-t border-white/10"
                    >
                        <div className="px-4 py-6 space-y-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.external ? '_blank' : undefined}
                                    rel={link.external ? 'noopener noreferrer' : undefined}
                                    className="block text-white/70 hover:text-white transition-colors duration-200 text-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}

                            {/* Mobile Network Switcher */}
                            {isWrongNetwork && (
                                <button
                                    onClick={() => switchChain({ chainId: cronosTestnet.id })}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FF3366]/10 border border-[#FF3366]/20 text-[#FF3366] font-bold"
                                >
                                    <AlertTriangle className="w-4 h-4" />
                                    Switch to Cronos Testnet
                                </button>
                            )}

                            <div className="flex gap-2 pt-4 border-t border-white/10">
                                {languages.map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => setCurrentLang(lang)}
                                        className={`px-3 py-1 rounded-full text-sm ${lang === currentLang
                                            ? 'bg-[#00D9FF] text-[#0A0E27]'
                                            : 'bg-white/10 text-white/70'
                                            }`}
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
