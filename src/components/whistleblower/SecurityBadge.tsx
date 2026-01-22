import { Shield, Lock, EyeOff, FileX } from 'lucide-react'

export default function SecurityBadge() {
    return (
        <div className="fixed top-24 right-4 z-50 hidden lg:block">
            <div className="glass-card rounded-xl p-4 border border-[#00FF88]/30 bg-[#00FF88]/5 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-3 pb-3 border-b border-[#00FF88]/20">
                    <Shield className="w-4 h-4 text-[#00FF88]" />
                    <span className="font-medium text-[#00FF88] text-sm">Secure Connection</span>
                </div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#00FF88]/80">
                        <Lock className="w-3 h-3" />
                        <span>End-to-end Encrypted</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#00FF88]/80">
                        <EyeOff className="w-3 h-3" />
                        <span>Anonymous Identity</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#00FF88]/80">
                        <FileX className="w-3 h-3" />
                        <span>No Local Logs</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
