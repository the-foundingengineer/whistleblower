import { Twitter, MessageCircle, Send, Github, Shield, FileText } from 'lucide-react'

const footerSections = [
    {
        title: 'Protocol',
        links: [
            { label: 'Documentation', href: '#' },
            { label: 'Smart Contracts', href: '#' },
            { label: 'Audit Report', href: '#' },
            { label: 'Whitepaper', href: '#' },
        ]
    },
    {
        title: 'Community',
        links: [
            { label: 'GitHub', href: 'https://github.com' },
            { label: 'Discord', href: 'https://discord.com' },
            { label: 'Twitter', href: 'https://twitter.com' },
            { label: 'Telegram', href: 'https://telegram.org' },
        ]
    },
    {
        title: 'Legal',
        links: [
            { label: 'Privacy Policy', href: '#' },
            { label: 'Terms of Service', href: '#' },
            { label: 'Cookie Policy', href: '#' },
        ]
    }
]

const socialLinks = [
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: MessageCircle, href: 'https://discord.com', label: 'Discord' },
    { icon: Send, href: 'https://telegram.org', label: 'Telegram' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
]

export default function Footer() {
    return (
        <footer className="bg-[#05070E] border-t border-white/5 pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
                    {/* Brand Section - Takes up 4 columns */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="text-3xl">🕵️</span>
                            <span className="text-2xl font-bold text-white tracking-tight">ShadowDrop</span>
                        </div>
                        <p className="text-white/40 text-base leading-relaxed mb-8 max-w-sm">
                            The first censorship-resistant platform where AI agents pay journalists automatically—no platforms, no trust required.
                        </p>
                        <div className="flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-[#00D9FF] hover:text-[#0A0E27] transition-all duration-300"
                                >
                                    <social.icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Spacer - Takes up 1 column */}
                    <div className="hidden lg:block lg:col-span-1" />

                    {/* Links - Takes up 7 columns */}
                    <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                        {footerSections.map((section) => (
                            <div key={section.title}>
                                <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">{section.title}</h4>
                                <ul className="space-y-4">
                                    {section.links.map((link) => (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                className="text-white/40 hover:text-[#00D9FF] transition-colors duration-200 text-sm"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full border border-white/5">
                        <span className="text-sm">🏆</span>
                        <span className="text-[10px] text-white/60 font-medium uppercase tracking-wider">
                            Cronos x402 Paytech Hackathon
                        </span>
                    </div>

                    <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8 text-xs text-white/30">
                        <p>© 2026 ShadowDrop Protocol</p>
                        <div className="flex items-center gap-6">
                            <span className="flex items-center gap-1.5 hover:text-white/50 transition-colors cursor-help">
                                <Shield className="w-3 h-3" />
                                Open Source MIT
                            </span>
                            <span className="flex items-center gap-1.5 hover:text-white/50 transition-colors cursor-help">
                                <FileText className="w-3 h-3" />
                                Not legal advice
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
