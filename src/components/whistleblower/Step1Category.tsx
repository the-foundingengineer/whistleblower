import { Building2, Landmark, Stethoscope, Globe, Banknote, FileText, Check } from 'lucide-react'

interface Step1CategoryProps {
    selectedCategory: string | null
    onSelect: (category: string) => void
}

const categories = [
    {
        id: 'corporate',
        icon: Building2,
        title: 'Corporate Fraud',
        description: 'Financial misconduct, accounting fraud, insider trading'
    },
    {
        id: 'government',
        icon: Landmark,
        title: 'Government Abuse',
        description: 'Corruption, civil rights violations, misuse of power'
    },
    {
        id: 'healthcare',
        icon: Stethoscope,
        title: 'Healthcare Violations',
        description: 'Medical malpractice, insurance fraud, patient safety'
    },
    {
        id: 'environmental',
        icon: Globe,
        title: 'Environmental Crime',
        description: 'Illegal dumping, emissions fraud, ecosystem damage'
    },
    {
        id: 'financial',
        icon: Banknote,
        title: 'Financial Misconduct',
        description: 'Money laundering, securities fraud, tax evasion'
    },
    {
        id: 'other',
        icon: FileText,
        title: 'Other',
        description: "Doesn't fit these categories - describe in detail"
    }
]

export default function Step1Category({ selectedCategory, onSelect }: Step1CategoryProps) {
    return (
        <div className="w-full max-w-6xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">
                    What type of information do you have?
                </h2>
                <p className="text-white/60 max-w-xl mx-auto text-lg">
                    This helps us route your submission to specialized journalists.
                    You can change this later.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {categories.map((category) => {
                    const isSelected = selectedCategory === category.id
                    return (
                        <div
                            key={category.id}
                            onClick={() => onSelect(category.id)}
                            className={`relative p-8 rounded-2xl border transition-all duration-300 cursor-pointer group min-h-[200px] flex flex-col justify-between ${isSelected
                                    ? 'bg-[#00FF88]/10 border-[#00FF88] shadow-[0_0_32px_rgba(0,255,136,0.15)] scale-[1.02]'
                                    : 'bg-white/[0.03] border-white/10 hover:border-[#00D9FF]/50 hover:bg-[#00D9FF]/5 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(0,217,255,0.1)]'
                                }`}
                        >
                            {isSelected && (
                                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#00FF88]/20 flex items-center justify-center animate-in fade-in zoom-in duration-200">
                                    <Check className="w-5 h-5 text-[#00FF88]" />
                                </div>
                            )}

                            <category.icon
                                className={`w-14 h-14 mb-6 transition-colors duration-300 ${isSelected ? 'text-[#00FF88]' : 'text-[#00D9FF] group-hover:text-[#00D9FF] text-white/80'
                                    }`}
                            />

                            <div>
                                <h3 className={`text-xl font-bold mb-3 transition-colors ${isSelected ? 'text-white' : 'text-white group-hover:text-[#00D9FF]'}`}>
                                    {category.title}
                                </h3>
                                <p className="text-sm text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                                    {category.description}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>

            <div className="text-center mt-12">
                <button
                    onClick={() => onSelect('skip')}
                    className="text-white/40 hover:text-white text-sm font-medium transition-colors hover:underline underline-offset-4"
                >
                    Not sure? Skip this step for now
                </button>
            </div>
        </div>
    )
}
