"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Phone, Lock, ShieldAlert, ArrowRight, ShieldCheck, Check } from "lucide-react";
import Logo from "@/components/Logo";

export default function RegisterPage() {
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  });

  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
    password?: string;
    confirmPassword?: string;
    termsAccepted?: string;
  }>({});
  
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors: typeof errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Full name is required.";
    } else if (/[0-9]/.test(formData.name)) {
      tempErrors.name = "Numbers are not allowed in the full name.";
    } else if (!/^[a-zA-Z\s]+$/.test(formData.name)) {
      tempErrors.name = "Name must only contain alphabets and spaces.";
    }

    if (!formData.email) {
      tempErrors.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!formData.phone) {
      tempErrors.phone = "Phone number is required.";
    } else if (!phoneRegex.test(formData.phone)) {
      tempErrors.phone = "Phone number must be exactly 10 digits.";
    }

    if (!formData.password) {
      tempErrors.password = "Password is required.";
    } else if (formData.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters.";
    }

    if (!formData.confirmPassword) {
      tempErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match.";
    }

    if (!formData.termsAccepted) {
      tempErrors.termsAccepted = "You must agree to the Terms of Service.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      localStorage.setItem("userLoggedIn", "true");
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.name);
      localStorage.setItem("userPhone", formData.phone);
      
      router.push("/home");
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full grid lg:grid-cols-12 bg-[#EAFBF7] font-sans antialiased">
      
      <div className="hidden lg:flex lg:col-span-5 bg-[#0E6B56] text-white p-12 flex-col justify-between relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(169,234,210,0.15),transparent_60%)]" />
        
        <div className="relative z-10">
          <Link href="/">
            <Logo theme="dark" showTagline={false} />
          </Link>
        </div>

        <div className="relative z-10 my-auto space-y-8 text-left">
          <h2 className="text-3xl font-extrabold tracking-tight leading-tight">
            Start booking top-rated doctors today.
          </h2>
          
          <p className="text-teal-100/80 text-sm leading-relaxed max-w-sm">
            Create your account to unlock verified telemedicine care, maintain historical consultation receipts, and attach diagnostic reports seamlessly.
          </p>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Instant 24x7 doctor bookings</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Flat 20% discount with promo codes</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Safe & secure e-prescriptions</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-teal-200">
          <ShieldCheck className="h-4 w-4" />
          <span>Verified Health Insurance Compliance</span>
        </div>
      </div>

      <div className="lg:col-span-7 flex items-center justify-center p-6 sm:p-12 bg-white lg:rounded-l-3xl shadow-2xl">
        <div className="w-full max-w-md space-y-8 text-left">
          
          <div className="lg:hidden flex justify-center mb-6">
            <Link href="/">
              <Logo theme="light" showTagline={false} />
            </Link>
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Create your account</h1>
            <p className="text-slate-500 text-sm mt-1.5">
              Enter your details to register as a Schedula patient.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                    errors.name 
                      ? "border-rose-500 focus:ring-rose-500/10" 
                      : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                  }`}
                />
              </div>
              {errors.name && <p className="mt-1 text-rose-600 text-xs font-medium">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="johndoe@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                    errors.email 
                      ? "border-rose-500 focus:ring-rose-500/10" 
                      : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                  }`}
                />
              </div>
              {errors.email && <p className="mt-1 text-rose-600 text-xs font-medium">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone Number (10 digit)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Phone className="h-4 w-4" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="9876543210"
                  maxLength={10}
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                    errors.phone 
                      ? "border-rose-500 focus:ring-rose-500/10" 
                      : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                  }`}
                />
              </div>
              {errors.phone && <p className="mt-1 text-rose-600 text-xs font-medium">{errors.phone}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••"
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                      errors.password 
                        ? "border-rose-500 focus:ring-rose-500/10" 
                        : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                    }`}
                  />
                </div>
                {errors.password && <p className="mt-1 text-rose-600 text-xs font-medium">{errors.password}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Confirm
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••"
                    className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                      errors.confirmPassword 
                        ? "border-rose-500 focus:ring-rose-500/10" 
                        : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                    }`}
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-rose-600 text-xs font-medium">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1 py-1">
              <div className="flex items-start gap-2">
                <input
                  id="termsAccepted"
                  type="checkbox"
                  name="termsAccepted"
                  checked={formData.termsAccepted}
                  onChange={handleInputChange}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500/20"
                />
                <label htmlFor="termsAccepted" className="text-xs text-slate-500 cursor-pointer select-none">
                  I consent to the Schedula terms and verify that all details are accurate for patient record tracking.
                </label>
              </div>
              {errors.termsAccepted && (
                <div className="flex items-center gap-1 mt-1 text-rose-600 text-xs font-semibold">
                  <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
                  <span>{errors.termsAccepted}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#0E6B56] hover:bg-[#0b5443] active:scale-[0.98] text-white text-sm font-bold rounded-xl shadow-md shadow-teal-900/10 focus:outline-none focus:ring-4 focus:ring-teal-500/10 transition-all disabled:opacity-50 disabled:pointer-events-none"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Creating Account...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Register & Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </button>
          </form>

          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500">
              Already have an account?{" "}
              <Link href="/login" className="text-teal-700 hover:underline font-bold">
                Sign In
              </Link>
            </p>

            <Link href="/" className="text-slate-500 hover:text-teal-700 font-bold transition-colors">
              Back home
            </Link>
          </div>

        </div>
      </div>

    </div>
  );
}
