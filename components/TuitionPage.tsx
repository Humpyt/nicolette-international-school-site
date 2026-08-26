import React, { useState, useEffect } from 'react';
import {
    Award, HelpCircle, ArrowRight, CheckCircle2,
    Calculator, ShieldCheck, Landmark,
    GraduationCap, Sparkles, ChevronRight, PieChart
} from 'lucide-react';
import { AdmissionForm } from './AdmissionForm';

import { useNavigate } from 'react-router-dom';

export const TuitionPage: React.FC = () => {
    const navigate = useNavigate();
    const onApply = () => navigate('/apply');
    const [activeTab, setActiveTab] = useState<'undergraduate' | 'graduate'>('undergraduate');
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const costs = {
        undergraduate: {
            tuition: 12500,
            fees: 850,
            housing: 4200,
            dining: 2100,
            books: 600,
        },
        graduate: {
            tuition: 18200,
            fees: 1200,
            housing: 5500,
            dining: 2100,
            books: 900,
        }
    };

    const currentCost = costs[activeTab];
    const totalCost = Object.values(currentCost).reduce((a: number, b: number) => a + b, 0);

    return (
        <div className={`transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'} font-sans text-educave-975 bg-educave-50 selection:bg-educave-200`}>

            {/* 1. PRESTIGE HERO */}
            <section className="relative pt-32 pb-48 overflow-hidden bg-educave-900">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2000&auto=format&fit=crop"
                        alt="University Hall"
                        className="w-full h-full object-cover opacity-10 scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-educave-900/80 via-educave-900/60 to-educave-900"></div>
                </div>

                <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                    <div className="max-w-4xl text-center md:text-left mx-auto md:mx-0">
                        <div className="inline-flex items-center gap-3 mb-8 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md animate-in slide-in-from-top duration-700">
                            <Landmark size={14} className="text-educave-400" />
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/70">Financial Excellence & Transparency</span>
                        </div>

                        <h1 className="text-6xl md:text-8xl font-serif font-bold text-white mb-8 leading-[0.9] tracking-tighter animate-in fade-in slide-in-from-bottom duration-1000">
                            An Investment <br />
                            <span className="text-educave-400 italic">For Generations.</span>
                        </h1>

                        <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-200">
                            We believe that world-class education is a shared commitment. Discover how we partner with families to make the exceptional accessible.
                        </p>

                        <div className="flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom duration-1000 delay-300 justify-center md:justify-start">
                            <button className="px-8 py-4 bg-educave-800 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white hover:text-educave-900 transition-all duration-500 flex items-center gap-2 group shadow-xl shadow-educave-950/20">
                                View Scholarship Index <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button className="px-8 py-4 bg-white/5 border border-white/20 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white hover:text-educave-900 transition-all duration-500">
                                Payment Strategy 2024/25
                            </button>
                        </div>
                    </div>
                </div>

                {/* Decorative Scroll Indicator */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce opacity-40">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white rotate-90 mb-8">Scroll</span>
                    <div className="w-px h-12 bg-gradient-to-b from-white to-transparent"></div>
                </div>
            </section>

            {/* 2. VALUE INDICATORS */}
            <div className="container mx-auto px-6 md:px-12 lg:px-24 -mt-24 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: "Students Receiving Aid", val: "85%", icon: ShieldCheck },
                        { label: "Avg. Aid Package", val: "$22,400", icon: Award },
                        { label: "Total Aid Portfolio", val: "$150M+", icon: Landmark },
                        { label: "Post-Graduation ROI", val: "94%", icon: PieChart }
                    ].map((stat) => (
                        <div key={stat.label} className="bg-white p-8 rounded-[32px] shadow-2xl border border-educave-900/5 group hover:-translate-y-2 transition-all duration-500">
                            <div className="w-12 h-12 rounded-2xl bg-educave-100 flex items-center justify-center text-educave-800 mb-6 group-hover:bg-educave-800 group-hover:text-white transition-colors duration-500">
                                <stat.icon size={24} />
                            </div>
                            <span className="block text-4xl font-serif font-bold text-educave-900 mb-2">{stat.val}</span>
                            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-educave-600/60">{stat.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* 3. COST ARCHITECTURE */}
            <section className="py-32">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex flex-col lg:flex-row items-center gap-20">

                        {/* LEFT: Context */}
                        <div className="w-full lg:w-1/3">
                            <div className="inline-flex items-center gap-2 mb-6">
                                <div className="h-px w-8 bg-educave-600"></div>
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-600">The Ledger</span>
                            </div>
                            <h2 className="text-5xl font-serif font-bold mb-8 text-educave-900">Cost of <br /> Attendance.</h2>
                            <p className="text-lg text-educave-900/60 font-light leading-relaxed mb-8">
                                Our fee structure is designed with absolute transparency. Select your academic path to see the precise breakdown of your investment.
                            </p>

                            <div className="flex p-1 bg-educave-100 rounded-full mb-12">
                                <button
                                    onClick={() => setActiveTab('undergraduate')}
                                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-500 ${activeTab === 'undergraduate' ? 'bg-educave-800 text-white shadow-lg' : 'text-educave-800/40 hover:text-educave-800'}`}
                                >
                                    Undergraduate
                                </button>
                                <button
                                    onClick={() => setActiveTab('graduate')}
                                    className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest rounded-full transition-all duration-500 ${activeTab === 'graduate' ? 'bg-educave-800 text-white shadow-lg' : 'text-educave-800/40 hover:text-educave-800'}`}
                                >
                                    Graduate
                                </button>
                            </div>

                            <div className="p-8 rounded-[32px] bg-educave-800/5 border border-educave-800/10">
                                <CheckCircle2 size={32} className="text-educave-800 mb-4" />
                                <p className="text-sm font-bold text-educave-900 mb-2">Need-Blind Admission</p>
                                <p className="text-xs text-educave-900/60 leading-relaxed">We evaluate applicants solely on their potential, regardless of their financial background.</p>
                            </div>
                        </div>

                        {/* RIGHT: Visual Breakdown */}
                        <div className="w-full lg:w-2/3">
                            <div className="bg-white rounded-[48px] border border-educave-900/10 shadow-xl overflow-hidden">
                                <div className="p-12">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-end">
                                        <div className="space-y-8">
                                            <CostItem label="Tuition" amount={currentCost.tuition} desc="Academic Instruction" />
                                            <CostItem label="Student Fees" amount={currentCost.fees} desc="Technology & Wellness" />
                                            <CostItem label="Room & Board" amount={currentCost.housing} desc="On-Campus Residency" />
                                            <CostItem label="Dining Plan" amount={currentCost.dining} desc="14 Meals per Week" />
                                            <CostItem label="Academic Materials" amount={currentCost.books} desc="Estimated Budget" />
                                        </div>

                                        <div className="p-10 rounded-[40px] bg-educave-900 text-white flex flex-col justify-between h-full">
                                            <div className="mb-12">
                                                <div className="flex justify-between items-center mb-10">
                                                    <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-educave-400">Total Investment</span>
                                                    <Calculator size={20} className="text-white/20" />
                                                </div>
                                                <div className="flex items-baseline gap-2">
                                                    <span className="text-6xl font-serif font-bold tracking-tighter">${totalCost.toLocaleString()}</span>
                                                    <span className="text-white/40 text-sm font-mono">/ SEM</span>
                                                </div>
                                                <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                                                    <div className="h-full bg-educave-500 w-3/4"></div>
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-white/40">
                                                    <span>Academic Year (Est.)</span>
                                                    <span className="text-white font-mono text-lg">${(totalCost * 2).toLocaleString()}</span>
                                                </div>
                                                <button
                                                    onClick={onApply}
                                                    className="w-full py-5 bg-educave-800 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-white hover:text-educave-900 transition-all duration-500 shadow-xl shadow-black/20"
                                                >
                                                    Generate Personal Estimate
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* 4. PRESTIGE SCHOLARSHIPS */}
            <section className="py-32 bg-educave-900 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-educave-800/10 blur-[120px]"></div>

                <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-400 mb-6 block">Merit-Based Awards</span>
                        <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 tracking-tight">Prestigious <br /> <span className="italic text-educave-400">Endowments.</span></h2>
                        <p className="text-lg text-white/50 font-light leading-relaxed">
                            Excellence should never be constrained by circumstance. Our scholarship portfolio is designed to recognize and support the leaders of tomorrow.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ScholarshipCard
                            icon={GraduationCap}
                            title="Royal Chancellor Award"
                            amt="Full Tuition"
                            desc="The University's highest academic distinction for incoming visionary leaders."
                        />
                        <ScholarshipCard
                            icon={Sparkles}
                            title="Global Innovator Grant"
                            amt="$15,000 / yr"
                            desc="Supporting students who have demonstrated exceptional practical contributions to STEM."
                            featured
                        />
                        <ScholarshipCard
                            icon={Award}
                            title="Legacy Scholars Fund"
                            amt="$10,000 / yr"
                            desc="Focused on first-generation scholars who show profound community leadership."
                        />
                    </div>
                </div>
            </section>

            {/* 5. ACADEMIC CALENDAR (MODERN TIMELINE) */}
            <section className="py-32">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20">
                        <div className="max-w-xl">
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-educave-600 mb-6 block">The Roadmap</span>
                            <h2 className="text-5xl font-serif font-bold text-educave-900">Critical Milestones.</h2>
                        </div>
                        <p className="max-w-xs text-educave-900/40 text-sm font-light leading-relaxed">Please note these dates are fixed for the 2024/25 academic cycle to ensure equitable processing.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <TimelineStep date="Oct 01" title="FAFSA Portal Opens" desc="Initial application window for federal and institutional need-based support." />
                        <TimelineStep date="Dec 15" title="Priority Scholarship" desc="Deadline for consideration for the Royal Chancellor and merit portfolios." />
                        <TimelineStep date="May 01" title="Enrollment Deposit" desc="Formal acceptance and reservation of your placement within the cohort." />
                        <TimelineStep date="Aug 01" title="Treasury Settlement" desc="Final processing of all institutional grants and tuition balance." last />
                    </div>
                </div>
            </section>

            {/* 6. CONCIERGE FAQ */}
            <section className="py-32 bg-educave-100/50">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                        <div className="lg:col-span-4">
                            <h2 className="text-4xl font-serif font-bold mb-8 text-educave-900">Advisor Support.</h2>
                            <p className="text-lg text-educave-900/50 font-light leading-relaxed mb-8">
                                Navigating university finance is a complex journey. Our specialist advisors are available for private consultations.
                            </p>
                            <button className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-educave-900 group hover:gap-6 transition-all duration-500">
                                <div className="w-12 h-12 rounded-full border border-educave-900/20 flex items-center justify-center group-hover:bg-educave-900 group-hover:text-white transition-all">
                                    <HelpCircle size={20} />
                                </div>
                                Book a Consultation
                            </button>
                        </div>
                        <div className="lg:col-span-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                                <FAQItem q="When do I apply for aid?" a="We recommend submitting your FAFSA as soon as it opens on October 1st. Priority deadline for institutional aid is Dec 15." />
                                <FAQItem q="International eligibility?" a="Yes, we offer specific merit-based endowments for global students, though federal aid is restricted to domestic residents." />
                                <FAQItem q="Work-study availability?" a="The University provides over 1,200 on-campus roles designed to integrate with academic schedules while providing stipend support." />
                                <FAQItem q="Deposit policy?" a="Enrollment deposits are non-refundable after the May 1st national deadline as they secure limited spaces within our programs." />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <AdmissionForm />
        </div>
    );
};

// SUB-COMPONENTS
const CostItem = ({ label, amount, desc }: { label: string, amount: number, desc: string }) => (
    <div className="group border-b border-educave-900/5 pb-6">
        <div className="flex justify-between items-baseline mb-2">
            <span className="text-xl font-serif font-bold text-educave-900">{label}</span>
            <span className="font-mono text-lg font-bold text-educave-800">${amount.toLocaleString()}</span>
        </div>
        <p className="text-[10px] font-bold uppercase tracking-widest text-educave-900/40">{desc}</p>
    </div>
);

const ScholarshipCard = ({ icon: Icon, title, amt, desc, featured }: { icon: React.ElementType, title: string, amt: string, desc: string, featured?: boolean }) => (
    <div className={`p-10 rounded-[40px] border transition-all duration-700 group ${featured ? 'bg-educave-800 border-educave-800 text-white shadow-2xl scale-105 z-10' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}>
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-transform duration-500 group-hover:rotate-12 ${featured ? 'bg-white/20' : 'bg-educave-800 text-educave-100'}`}>
            <Icon size={32} />
        </div>
        <h3 className="text-2xl font-serif font-bold mb-4">{title}</h3>
        <div className={`text-4xl font-serif font-bold mb-8 ${featured ? 'text-white' : 'text-educave-400'}`}>{amt}</div>
        <p className={`text-sm font-light leading-relaxed ${featured ? 'text-white/80' : 'text-white/40'}`}>{desc}</p>
    </div>
);

const TimelineStep = ({ date, title, desc, last }: { date: string, title: string, desc: string, last?: boolean }) => (
    <div className="relative p-10 rounded-[32px] bg-white border border-educave-900/5 hover:border-educave-600/30 transition-all duration-500 group">
        <span className="text-xs font-mono font-bold text-educave-600 mb-4 block group-hover:translate-x-2 transition-transform">{date}</span>
        <h3 className="text-xl font-serif font-bold text-educave-900 mb-4">{title}</h3>
        <p className="text-xs text-educave-900/40 leading-relaxed font-light">{desc}</p>
        {!last && <div className="hidden md:block absolute -right-2 top-1/2 -translate-y-1/2 text-educave-600/20"><ChevronRight size={24} /></div>}
    </div>
);

const FAQItem = ({ q, a }: { q: string, a: string }) => (
    <div className="space-y-4">
        <h4 className="text-xl font-serif font-bold text-educave-900">{q}</h4>
        <div className="h-px w-12 bg-educave-600"></div>
        <p className="text-educave-900/50 text-sm leading-relaxed font-light">{a}</p>
    </div>
);
