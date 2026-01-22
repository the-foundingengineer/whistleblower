import { ServerCrash, Banknote, EyeOff } from 'lucide-react'

const problems = [
    {
        icon: ServerCrash,
        title: 'Centralized Platforms Can Be Shut Down',
        description:
            'SecureDrop, WikiLeaks, and other platforms are single points of failure. Governments pressure. Companies censor. Sources lose protection.',
    },
    {
        icon: Banknote,
        title: "Journalists Can't Compensate Sources",
        description:
            'Traditional payment rails create paper trails. Crypto is too complex. Sources risk everything for zero compensation guarantees.',
    },
    {
        icon: EyeOff,
        title: 'Submissions Disappear Into Black Boxes',
        description:
            'No transparency. No accountability. No way to know if anyone even saw your evidence. Trust is required at every step.',
    },
]

export default function ProblemSection() {
    return (
        <section
            id="about"
            className="relative bg-[#0F1629] overflow-hidden py-28 sm:py-32 flex justify-center"
        >
            {/* Background glows */}
            <div className="absolute top-0 left-1/4 w-[28rem] h-[28rem] bg-[#FF3366]/10 rounded-full blur-[140px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] bg-[#00D9FF]/5 rounded-full blur-[140px] pointer-events-none" />

            {/* Main wrapper */}
            <div className="relative z-10 w-full max-w-6xl px-6 lg:px-8 flex flex-col items-center">
                {/* Header */}
                <div className="w-full max-w-3xl text-center">
                    <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                        Whistleblowing Infrastructure is{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3366] to-[#FF5C8D]">
                            Broken
                        </span>
                    </h2>

                    <p className="mt-6 text-lg text-gray-400 leading-relaxed">
                        The current tools fail to protect the people who risk everything to
                        tell the truth.
                    </p>
                </div>

                {/* Cards container */}
                <div className="mt-20 w-full flex flex-col md:flex-row justify-center gap-10">
                    {problems.map((problem) => (
                        <div
                            key={problem.title}
                            className="group relative w-full max-w-sm"
                        >
                            {/* Glow on hover */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#FF3366]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl blur-xl" />

                            <div className="relative flex h-full flex-col rounded-3xl border border-white/5 bg-[#0A0E27]/60 p-10 backdrop-blur-xl transition-all duration-300 group-hover:-translate-y-2 group-hover:border-[#FF3366]/30 overflow-hidden">
                                {/* Soft overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#FF3366]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10 flex flex-col">
                                    <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF3366]/10 border border-[#FF3366]/20 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#FF3366]/50">
                                        <problem.icon
                                            className="h-7 w-7 text-[#FF3366]"
                                            strokeWidth={1.5}
                                        />
                                    </div>

                                    <h3 className="text-xl font-semibold text-white group-hover:text-[#FF3366] transition-colors duration-300">
                                        {problem.title}
                                    </h3>

                                    <p className="mt-4 text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                                        {problem.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
