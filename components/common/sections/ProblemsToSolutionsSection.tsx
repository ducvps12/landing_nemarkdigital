'use client'

import Image from 'next/image'
import { AlertCircle, ArrowDown, CheckCircle2, type LucideIcon } from 'lucide-react'

export interface ProblemItem {
    title: string
    description?: string
}

interface ProblemsToSolutionsSectionProps {
    badge?: string
    title: string
    subtitle?: string
    problems: ProblemItem[]
    solutionEyebrow?: string
    solutionTitle: string
    solutionHighlight?: string
    solutionPoints?: string[]
    solutionImageSrc?: string
    solutionImageAlt?: string
    solutionIcon?: LucideIcon
}

/**
 * Reusable corporate Problem -> Solution showcase replacing scattered tilted pills and hand-drawn arrows.
 */
export default function ProblemsToSolutionsSection({
    badge = 'Thách thức phổ biến',
    title,
    subtitle,
    problems,
    solutionEyebrow = 'Tất cả sẽ được khắc phục với giải pháp',
    solutionTitle,
    solutionHighlight,
    solutionPoints = [],
    solutionImageSrc,
    solutionImageAlt = 'Chuyên gia giải pháp Nemark',
    solutionIcon: SolutionIcon,
}: ProblemsToSolutionsSectionProps) {
    return (
        <section className="py-16 lg:py-20 bg-slate-50/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Corporate Section Heading */}
                <div className="text-center max-w-3xl mx-auto mb-12" data-aos="fade-up">
                    <span className="inline-block px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-primary-dark text-xs font-bold uppercase tracking-wider mb-3">
                        {badge}
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Structured Uniform Problem Grid */}
                <div
                    className={`grid grid-cols-1 sm:grid-cols-2 ${
                        problems.length >= 6
                            ? 'lg:grid-cols-3'
                            : problems.length === 5
                            ? 'lg:grid-cols-5'
                            : 'lg:grid-cols-4'
                    } gap-5`}
                >
                    {problems.map((problem, index) => (
                        <div
                            key={problem.title}
                            data-aos="fade-up"
                            data-aos-delay={index * 70}
                            className="group relative bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-xs hover:shadow-lg hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between overflow-hidden"
                        >
                            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary-dark scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                            <div>
                                <div className="flex items-center justify-between mb-3.5">
                                    <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100">
                                        <AlertCircle className="w-4 h-4" />
                                    </div>
                                    <span className="text-xs font-bold text-slate-400">
                                        0{index + 1}
                                    </span>
                                </div>
                                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug mb-1.5">
                                    {problem.title}
                                </h3>
                                {problem.description && (
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                        {problem.description}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Subtle Architectural Transition Arrow */}
                <div className="flex justify-center my-6" data-aos="fade-down">
                    <div className="w-11 h-11 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-primary-dark">
                        <ArrowDown className="w-5 h-5" />
                    </div>
                </div>

                {/* Enterprise Navy Solution Panel */}
                <div
                    className="rounded-3xl bg-gradient-to-br from-[#0F2854] via-[#1C4D8D] to-[#2563EB] text-white shadow-2xl overflow-hidden border border-white/10"
                    data-aos="fade-up"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 sm:p-10 lg:p-12">
                        {/* Left Visual Frame */}
                        <div className="lg:col-span-5 flex justify-center">
                            {solutionImageSrc ? (
                                <div className="bg-white rounded-2xl p-4 shadow-xl border border-white/30 w-full max-w-[300px]">
                                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                                        <Image
                                            src={solutionImageSrc}
                                            alt={solutionImageAlt}
                                            fill
                                            className="object-contain p-2"
                                        />
                                    </div>
                                </div>
                            ) : (
                                <div className="w-40 h-40 rounded-3xl bg-white/12 border border-white/25 backdrop-blur-md flex items-center justify-center shadow-inner">
                                    {SolutionIcon ? (
                                        <SolutionIcon className="w-16 h-16 text-amber-300" />
                                    ) : (
                                        <CheckCircle2 className="w-16 h-16 text-amber-300" />
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Right Solution Copy */}
                        <div className="lg:col-span-7 flex flex-col gap-4 text-center lg:text-left">
                            <p className="text-sky-200 text-xs sm:text-sm font-bold uppercase tracking-widest">
                                {solutionEyebrow}
                            </p>
                            <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight text-white">
                                {solutionTitle}{' '}
                                {solutionHighlight && (
                                    <span className="text-amber-300 block sm:inline">
                                        {solutionHighlight}
                                    </span>
                                )}
                            </h3>

                            {solutionPoints.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                    {solutionPoints.map((pt) => (
                                        <div
                                            key={pt}
                                            className="flex items-center gap-2.5 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 text-left"
                                        >
                                            <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                                            <span className="text-sm font-semibold text-white/95">
                                                {pt}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
