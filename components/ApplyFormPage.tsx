import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight, UploadCloud } from 'lucide-react';

export const ApplyFormPage: React.FC = () => {
    const navigate = useNavigate();
    const onBack = () => navigate('/apply');

    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        dob: '',
        citizenship: 'United States',
        email: '',
        address: '',
        highSchool: '',
        gradYear: '',
        gpa: '',
        major: 'Computer Science',
        essay: ''
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Validate form fields
    const validateStep = (currentStep: number): boolean => {
        const newErrors: Record<string, string> = {};

        if (currentStep === 1) {
            if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
            if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
            if (!formData.dob) newErrors.dob = 'Date of birth is required';
            if (!formData.email.trim()) {
                newErrors.email = 'Email is required';
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
                newErrors.email = 'Please enter a valid email address';
            }
            if (!formData.address.trim()) newErrors.address = 'Address is required';
        }

        if (currentStep === 2) {
            if (!formData.highSchool.trim()) newErrors.highSchool = 'High school name is required';
            if (!formData.gradYear) newErrors.gradYear = 'Graduation year is required';
            if (!formData.gpa) {
                newErrors.gpa = 'GPA is required';
            } else if (parseFloat(formData.gpa) < 0 || parseFloat(formData.gpa) > 4.0) {
                newErrors.gpa = 'GPA must be between 0.0 and 4.0';
            }
        }

        if (currentStep === 3) {
            if (!formData.essay.trim()) newErrors.essay = 'Essay is required';
            else if (formData.essay.trim().length < 100) {
                newErrors.essay = 'Essay must be at least 100 characters';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const steps = [
        { num: 1, label: "Personal Info" },
        { num: 2, label: "Academic History" },
        { num: 3, label: "Essay & Docs" },
        { num: 4, label: "Review" }
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();

        // Validate current step before proceeding
        if (!validateStep(step)) {
            // Scroll to first error
            const firstErrorField = document.querySelector('[aria-invalid="true"]') as HTMLElement;
            if (firstErrorField) {
                firstErrorField.focus();
                firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        if (step < 4) {
            setStep(prev => prev + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            // Submit
            setIsSubmitted(true);
            window.scrollTo(0, 0);
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-educave-50 font-sans pt-20 pb-20 flex items-center justify-center">
                <div className="bg-white p-16 rounded-2xl shadow-xl text-center max-w-2xl animate-in zoom-in duration-500">
                    <div className="w-24 h-24 bg-educave-100 rounded-full flex items-center justify-center mx-auto mb-8 text-educave-700">
                        <Check size={48} />
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-educave-900 mb-6">Application Received</h2>
                    <p className="text-xl text-gray-500 mb-8 leading-relaxed">
                        Thank you, <span className="font-bold text-educave-900">{formData.firstName}</span>. Your application has been successfully submitted to the Admissions Committee.
                    </p>
                    <div className="bg-educave-50 p-6 rounded-lg border border-gray-200 mb-8">
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Reference Number</p>
                        <p className="text-2xl font-mono text-educave-900">APP-{Math.floor(Math.random() * 1000000)}</p>
                    </div>
                    <p className="text-sm text-gray-400 mb-8">
                        A confirmation email has been sent to {formData.email}. You can track your status in the applicant portal.
                    </p>
                    <button onClick={onBack} className="bg-educave-900 text-white px-10 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-800 transition-colors rounded-full">
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-educave-50 font-sans selection:bg-educave-900 selection:text-white pt-20 pb-20">
            <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-5xl">

                {/* Header */}
                <div className="mb-12">
                    <button onClick={onBack} className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-educave-900 transition-colors mb-6">
                        <ArrowLeft size={14} /> Back to Overview
                    </button>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-educave-900 mb-4">Application for Admission</h1>
                    <p className="text-gray-500">Fall 2025 Semester • Undergraduate</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">

                    {/* Sidebar: Progress */}
                    <div className="w-full lg:w-1/4">
                        <div className="sticky top-32">
                            <div className="space-y-0 relative">
                                {/* Vertical Line */}
                                <div className="absolute left-3 top-4 bottom-4 w-px bg-gray-200 -z-10"></div>

                                {steps.map((s) => (
                                    <div key={s.num} className={`flex items-center gap-4 py-4 ${step === s.num ? 'opacity-100' : 'opacity-50'}`}>
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-colors ${step >= s.num ? 'bg-educave-900 border-educave-900 text-white' : 'bg-white border-gray-300 text-gray-400'}`}>
                                            {step > s.num ? <Check size={12} /> : s.num}
                                        </div>
                                        <span className={`text-sm font-bold uppercase tracking-widest ${step === s.num ? 'text-educave-900' : 'text-gray-400'}`}>{s.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Form Area */}
                    <div className="w-full lg:w-3/4">
                        <div className="bg-white p-8 md:p-12 shadow-sm border border-gray-100 min-h-[600px] relative">

                            <form onSubmit={handleNext}>
                                {step === 1 && (
                                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                        <h2 className="text-2xl font-serif font-bold text-educave-900 mb-8">Personal Information</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div className="group">
                                                <label htmlFor="firstName" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                                                <input
                                                    id="firstName"
                                                    name="firstName"
                                                    value={formData.firstName}
                                                    onChange={handleChange}
                                                    type="text"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.firstName ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.firstName ? 'true' : 'false'}
                                                    aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                                                />
                                                {errors.firstName && <p id="firstName-error" className="text-educave-700 text-xs mt-1">{errors.firstName}</p>}
                                            </div>
                                            <div className="group">
                                                <label htmlFor="lastName" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                                                <input
                                                    id="lastName"
                                                    name="lastName"
                                                    value={formData.lastName}
                                                    onChange={handleChange}
                                                    type="text"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.lastName ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.lastName ? 'true' : 'false'}
                                                    aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                                                />
                                                {errors.lastName && <p id="lastName-error" className="text-educave-700 text-xs mt-1">{errors.lastName}</p>}
                                            </div>
                                            <div className="group">
                                                <label htmlFor="dob" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Date of Birth</label>
                                                <input
                                                    id="dob"
                                                    name="dob"
                                                    value={formData.dob}
                                                    onChange={handleChange}
                                                    type="date"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.dob ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.dob ? 'true' : 'false'}
                                                    aria-describedby={errors.dob ? 'dob-error' : undefined}
                                                />
                                                {errors.dob && <p id="dob-error" className="text-educave-700 text-xs mt-1">{errors.dob}</p>}
                                            </div>
                                            <div className="group">
                                                <label htmlFor="citizenship" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Citizenship</label>
                                                <select
                                                    id="citizenship"
                                                    name="citizenship"
                                                    value={formData.citizenship}
                                                    onChange={handleChange}
                                                    className="w-full border-b border-gray-300 py-2 focus:border-educave-900 focus:outline-none transition-colors bg-transparent"
                                                >
                                                    <option>United States</option>
                                                    <option>International</option>
                                                </select>
                                            </div>
                                            <div className="group md:col-span-2">
                                                <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    type="email"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.email ? 'true' : 'false'}
                                                    aria-describedby={errors.email ? 'email-error' : undefined}
                                                />
                                                {errors.email && <p id="email-error" className="text-educave-700 text-xs mt-1">{errors.email}</p>}
                                            </div>
                                            <div className="group md:col-span-2">
                                                <label htmlFor="address" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Permanent Address</label>
                                                <input
                                                    id="address"
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleChange}
                                                    type="text"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.address ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.address ? 'true' : 'false'}
                                                    aria-describedby={errors.address ? 'address-error' : undefined}
                                                />
                                                {errors.address && <p id="address-error" className="text-educave-700 text-xs mt-1">{errors.address}</p>}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                        <h2 className="text-2xl font-serif font-bold text-educave-900 mb-8">Academic History</h2>
                                        <div className="space-y-8">
                                            <div className="group">
                                                <label htmlFor="highSchool" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">High School Name</label>
                                                <input
                                                    id="highSchool"
                                                    name="highSchool"
                                                    value={formData.highSchool}
                                                    onChange={handleChange}
                                                    type="text"
                                                    className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.highSchool ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                    required
                                                    aria-invalid={errors.highSchool ? 'true' : 'false'}
                                                />
                                                {errors.highSchool && <p className="text-educave-700 text-xs mt-1">{errors.highSchool}</p>}
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="group">
                                                    <label htmlFor="gradYear" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Graduation Year</label>
                                                    <input
                                                        id="gradYear"
                                                        name="gradYear"
                                                        value={formData.gradYear}
                                                        onChange={handleChange}
                                                        type="number"
                                                        className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.gradYear ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                        required
                                                        aria-invalid={errors.gradYear ? 'true' : 'false'}
                                                    />
                                                    {errors.gradYear && <p className="text-educave-700 text-xs mt-1">{errors.gradYear}</p>}
                                                </div>
                                                <div className="group">
                                                    <label htmlFor="gpa" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">GPA (Weighted)</label>
                                                    <input
                                                        id="gpa"
                                                        name="gpa"
                                                        value={formData.gpa}
                                                        onChange={handleChange}
                                                        type="text"
                                                        className={`w-full border-b py-2 focus:outline-none transition-colors bg-transparent ${errors.gpa ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-educave-900'}`}
                                                        required
                                                        aria-invalid={errors.gpa ? 'true' : 'false'}
                                                    />
                                                    {errors.gpa && <p className="text-educave-700 text-xs mt-1">{errors.gpa}</p>}
                                                </div>
                                            </div>
                                            <div className="group">
                                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Intended Major</label>
                                                <select name="major" value={formData.major} onChange={handleChange} className="w-full border-b border-gray-300 py-2 focus:border-educave-900 focus:outline-none transition-colors bg-transparent">
                                                    <option>Computer Science</option>
                                                    <option>Business Administration</option>
                                                    <option>Fine Arts</option>
                                                    <option>Undecided</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                        <h2 className="text-2xl font-serif font-bold text-educave-900 mb-8">Essay & Documents</h2>
                                        <div className="space-y-8">
                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Personal Statement (Max 500 words)</label>
                                                <textarea name="essay" value={formData.essay} onChange={handleChange} className="w-full border border-gray-200 p-4 h-64 focus:border-educave-900 focus:outline-none transition-colors bg-educave-50 resize-none" placeholder="Tell us your story..."></textarea>
                                            </div>

                                            <div className="border-t border-gray-100 pt-8">
                                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Upload Transcript</label>
                                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-center hover:border-educave-900 hover:bg-educave-50 transition-all cursor-pointer">
                                                    <UploadCloud className="text-gray-400 mb-2" />
                                                    <p className="text-sm text-gray-600 font-bold">Click to upload or drag and drop</p>
                                                    <p className="text-xs text-gray-400">PDF, DOCX up to 10MB</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {step === 4 && (
                                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                                        <h2 className="text-2xl font-serif font-bold text-educave-900 mb-8">Review Application</h2>

                                        <div className="bg-educave-50 p-8 rounded-xl border border-gray-200 mb-8 space-y-8">

                                            {/* Section 1 */}
                                            <div>
                                                <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                                                    <h3 className="font-bold text-educave-900 uppercase tracking-widest text-xs">Personal Info</h3>
                                                    <button type="button" onClick={() => setStep(1)} className="text-xs text-educave-700 hover:underline">Edit</button>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Full Name</span>
                                                        <span className="font-medium text-gray-800">{formData.firstName} {formData.lastName}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Email</span>
                                                        <span className="font-medium text-gray-800">{formData.email}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Date of Birth</span>
                                                        <span className="font-medium text-gray-800">{formData.dob}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Citizenship</span>
                                                        <span className="font-medium text-gray-800">{formData.citizenship}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Section 2 */}
                                            <div>
                                                <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                                                    <h3 className="font-bold text-educave-900 uppercase tracking-widest text-xs">Academic History</h3>
                                                    <button type="button" onClick={() => setStep(2)} className="text-xs text-educave-700 hover:underline">Edit</button>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">High School</span>
                                                        <span className="font-medium text-gray-800">{formData.highSchool}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Grad Year</span>
                                                        <span className="font-medium text-gray-800">{formData.gradYear}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">GPA</span>
                                                        <span className="font-medium text-gray-800">{formData.gpa}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-gray-400 text-xs uppercase">Major</span>
                                                        <span className="font-medium text-gray-800">{formData.major}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Section 3 */}
                                            <div>
                                                <div className="flex items-center justify-between mb-4 border-b border-gray-200 pb-2">
                                                    <h3 className="font-bold text-educave-900 uppercase tracking-widest text-xs">Essay</h3>
                                                    <button type="button" onClick={() => setStep(3)} className="text-xs text-educave-700 hover:underline">Edit</button>
                                                </div>
                                                <p className="text-sm text-gray-600 italic line-clamp-3">
                                                    "{formData.essay || 'No essay entered.'}"
                                                </p>
                                            </div>

                                        </div>

                                        <div className="bg-educave-900 text-white p-6 rounded-lg flex justify-between items-center">
                                            <div>
                                                <p className="text-xs font-bold uppercase tracking-widest opacity-70">Total Due</p>
                                                <p className="text-2xl font-serif font-bold">$75.00</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-xs opacity-70">Secure Payment via Stripe</p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Navigation Buttons */}
                                <div className="mt-12 flex justify-between items-center pt-8 border-t border-gray-100">
                                    {step > 1 ? (
                                        <button type="button" onClick={() => setStep(prev => prev - 1)} className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-educave-900 transition-colors">
                                            Back
                                        </button>
                                    ) : <div></div>}

                                    <button type="submit" className="bg-educave-900 text-white px-8 py-4 text-xs font-bold uppercase tracking-widest hover:bg-educave-700 transition-colors flex items-center gap-2">
                                        {step === 4 ? 'Submit Application' : 'Save & Continue'} <ChevronRight size={14} />
                                    </button>
                                </div>
                            </form>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};
