import { Check } from 'lucide-react'

interface ProgressStepperProps {
    currentStep: number
    steps: string[]
}

export default function ProgressStepper({ currentStep, steps }: ProgressStepperProps) {
    return (
        <div className="w-full max-w-5xl mx-auto mb-16 px-4">
            <div className="flex items-center justify-between relative">
                {steps.map((step, index) => {
                    const stepNum = index + 1
                    const isActive = stepNum === currentStep
                    const isCompleted = stepNum < currentStep
                    const isLast = index === steps.length - 1

                    return (
                        <div key={step} className="flex-1 flex items-center">
                            {/* Step Circle & Label Container */}
                            <div className="relative flex flex-col items-center z-10 w-full">
                                <div
                                    className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${isActive
                                            ? 'bg-[#0A0E27] border-[#00FF88] text-white shadow-[0_0_20px_rgba(0,255,136,0.4)] scale-110'
                                            : isCompleted
                                                ? 'bg-[#00FF88] border-[#00FF88] text-[#0A0E27]'
                                                : 'bg-[#0A0E27] border-white/10 text-white/30'
                                        }`}
                                >
                                    {isCompleted ? (
                                        <Check className="w-5 h-5 sm:w-6 sm:h-6" />
                                    ) : (
                                        <span className={`font-bold ${isActive ? 'text-base sm:text-lg' : 'text-sm sm:text-base'}`}>
                                            {stepNum}
                                        </span>
                                    )}
                                </div>

                                <span
                                    className={`absolute top-14 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 ${isActive
                                            ? 'text-[#00FF88] translate-y-0 opacity-100'
                                            : isCompleted
                                                ? 'text-white/50'
                                                : 'text-white/20 hidden sm:block'
                                        }`}
                                >
                                    {step}
                                </span>
                            </div>

                            {/* Connecting Line (not for last item) */}
                            {!isLast && (
                                <div className="flex-1 h-0.5 mx-2 sm:mx-4 bg-white/10 relative overflow-hidden rounded-full">
                                    <div
                                        className={`absolute inset-0 bg-gradient-to-r from-[#00FF88] to-[#00D9FF] transition-transform duration-700 ease-out origin-left ${isCompleted ? 'scale-x-100' : 'scale-x-0'
                                            }`}
                                    />
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
