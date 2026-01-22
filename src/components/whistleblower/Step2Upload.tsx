import { useState, useCallback, useEffect } from 'react'
import { Upload, File, X, Check, Loader2, Shield } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FileItem {
    id: string
    name: string
    size: string
    status: 'encrypting' | 'uploading' | 'complete'
    progress: number
    ipfsHash?: string
    file: File
}

interface Step2UploadProps {
    onFilesChange?: (files: File[]) => void
}

export default function Step2Upload({ onFilesChange }: Step2UploadProps) {
    const [files, setFiles] = useState<FileItem[]>([])
    const [isDragging, setIsDragging] = useState(false)

    // Pass files to parent whenever they change
    useEffect(() => {
        const completedFiles = files
            .filter(f => f.status === 'complete')
            .map(f => f.file)
        onFilesChange?.(completedFiles)
    }, [files, onFilesChange])

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const simulateUpload = useCallback((file: File) => {
        const id = Math.random().toString(36).substr(2, 9)
        const newFile: FileItem = {
            id,
            name: file.name,
            size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
            status: 'encrypting',
            progress: 0,
            file
        }

        setFiles(prev => [...prev, newFile])

        // Simulate encryption and upload process
        let progress = 0
        const interval = setInterval(() => {
            progress += 5
            setFiles(prev => prev.map(f => {
                if (f.id === id) {
                    if (progress < 40) return { ...f, progress, status: 'encrypting' }
                    if (progress < 90) return { ...f, progress, status: 'uploading' }
                    return { ...f, progress: 100, status: 'complete', ipfsHash: 'Qm' + Math.random().toString(36).substr(2, 40) }
                }
                return f
            }))

            if (progress >= 100) clearInterval(interval)
        }, 100)
    }, [])

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        Array.from(e.dataTransfer.files).forEach(simulateUpload)
    }

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            Array.from(e.target.files).forEach(simulateUpload)
        }
    }

    const removeFile = (id: string) => {
        setFiles(prev => prev.filter(f => f.id !== id))
    }

    return (
        <div className="w-full max-w-3xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-white mb-6 tracking-tight">Upload Evidence</h2>
                <p className="text-white/60 max-w-xl mx-auto text-lg leading-relaxed">
                    Files are encrypted locally in your browser using AES-256 before they ever touch our servers.
                </p>
            </div>

            {/* Security Notice */}
            <div className="relative overflow-hidden bg-[#00FF88]/5 border border-[#00FF88]/20 rounded-2xl p-6 mb-10 group hover:bg-[#00FF88]/10 transition-colors duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF88]/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                <div className="flex items-start gap-5 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-[#00FF88]/10 flex items-center justify-center shrink-0 border border-[#00FF88]/20">
                        <Shield className="w-6 h-6 text-[#00FF88]" />
                    </div>
                    <div>
                        <h4 className="font-bold text-white text-lg mb-2">Client-Side Encryption Active</h4>
                        <p className="text-white/70 leading-relaxed">
                            Your files are encrypted on <span className="text-white font-semibold">YOUR device</span>.
                            We never see the original files, only the encrypted blobs.
                        </p>
                    </div>
                </div>
            </div>

            {/* Drop Zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => document.getElementById('file-input')?.click()}
                className={`group relative h-96 rounded-3xl border-2 border-dashed transition-all duration-500 flex flex-col items-center justify-center cursor-pointer mb-12 overflow-hidden ${isDragging
                    ? 'border-[#00FF88] bg-[#00FF88]/5 scale-[1.02] shadow-[0_0_50px_rgba(0,255,136,0.15)]'
                    : 'border-white/10 bg-white/[0.02] hover:border-[#00D9FF]/50 hover:bg-[#00D9FF]/5'
                    }`}
            >
                <div className={`absolute inset-0 bg-gradient-to-br from-[#00D9FF]/5 to-[#00FF88]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${isDragging ? 'opacity-100' : ''}`} />

                <input
                    type="file"
                    id="file-input"
                    className="hidden"
                    multiple
                    onChange={handleFileInput}
                />

                <div className={`relative z-10 p-8 rounded-full bg-[#0A0E27] border border-white/10 mb-8 transition-transform duration-500 group-hover:scale-110 group-hover:border-[#00D9FF]/30 ${isDragging ? 'scale-110 border-[#00FF88]/50' : ''}`}>
                    <Upload className={`w-10 h-10 transition-colors duration-500 ${isDragging ? 'text-[#00FF88]' : 'text-white/50 group-hover:text-[#00D9FF]'}`} />
                </div>

                <h3 className="relative z-10 text-2xl font-bold text-white mb-3 group-hover:text-[#00D9FF] transition-colors">
                    {isDragging ? 'Drop files to encrypt' : 'Drop files here'}
                </h3>
                <p className="relative z-10 text-white/50 mb-8">or click to browse from your device</p>

                <div className="relative z-10 flex gap-4 text-xs font-mono text-white/30 uppercase tracking-wider">
                    <span>PDF</span>
                    <span>DOCX</span>
                    <span>JPG</span>
                    <span>MP4</span>
                    <span>ZIP</span>
                </div>
            </div>

            {/* File List */}
            <div className="space-y-4">
                <AnimatePresence>
                    {files.map((file) => (
                        <motion.div
                            key={file.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                            className="group relative bg-[#0F1629] border border-white/10 rounded-2xl p-5 overflow-hidden hover:border-white/20 transition-colors"
                        >
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-[#00D9FF]/30 transition-colors">
                                        <File className="w-6 h-6 text-[#00D9FF]" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white text-lg mb-1">{file.name}</h4>
                                        <div className="flex items-center gap-4 text-sm">
                                            <span className="text-white/40 font-mono">{file.size}</span>
                                            {file.status === 'complete' ? (
                                                <span className="text-[#00FF88] flex items-center gap-1.5 font-medium bg-[#00FF88]/10 px-2 py-0.5 rounded text-xs">
                                                    <Check className="w-3 h-3" /> Encrypted & Ready
                                                </span>
                                            ) : (
                                                <span className="text-[#00D9FF] flex items-center gap-1.5 font-medium">
                                                    <Loader2 className="w-3 h-3 animate-spin" />
                                                    {file.status === 'encrypting' ? 'Encrypting...' : 'Uploading...'}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => removeFile(file.id)}
                                    className="p-3 hover:bg-white/10 rounded-xl transition-colors text-white/30 hover:text-[#FF3366]"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Progress Bar */}
                            {file.status !== 'complete' && (
                                <div className="absolute bottom-0 left-0 h-1 bg-white/5 w-full">
                                    <motion.div
                                        className="h-full bg-gradient-to-r from-[#00D9FF] to-[#00FF88] shadow-[0_0_10px_rgba(0,217,255,0.5)]"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${file.progress}%` }}
                                    />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    )
}
