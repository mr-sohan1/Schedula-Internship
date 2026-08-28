"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Check } from "lucide-react";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const validate = () => {
    const tempErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      tempErrors.email = "Email address is required.";
    } else if (!emailRegex.test(email)) {
      tempErrors.email = " Please enter a valid email address." ;
    }

    if (!password) {
      tempErrors.password = "Password is required.";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError("");
    
    if (!validate()) return;

    setLoading(true);

    setTimeout(() => {
      if (email === "demo@schedula.com" || (email.includes("@") && password.length >= 6)) {
        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userName", email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1));
        
        router.push("/home");
      } else {
        setGeneralError("Invalid credentials. Try demo@schedula.com / 123456");
        setLoading(false);
      }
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
            Welcome back to simpler healthcare booking.
          </h2>

          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Discover doctors</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Select available slots</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-1 bg-white/10 rounded-full text-white shrink-0">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <span className="text-sm font-semibold">Confirm appointments</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-teal-200">
          <ShieldCheck className="h-4 w-4" />
          <span>Secured patient authentication gateway</span>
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
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Sign in to Schedula</h1>
            <p className="text-slate-500 text-sm mt-1.5">
              Use one of the demo accounts below.
            </p>
          </div>

          {generalError && (
            <div className="p-3 rounded-lg bg-rose-50 border border-rose-100 text-rose-600 text-xs text-center font-semibold">
              {generalError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="patient@schedula.com"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                    errors.email 
                      ? "border-rose-500 focus:ring-rose-500/10" 
                      : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                  }`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-rose-600 text-xs font-medium">{errors.email}</p>
              )}
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Password
                </label>
                <Link href="#" className="text-xs font-semibold text-teal-600 hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-10 py-2.5 bg-slate-50 border rounded-xl text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:ring-4 transition-all ${
                    errors.password 
                      ? "border-rose-500 focus:ring-rose-500/10" 
                      : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-600"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-rose-600 text-xs font-medium">{errors.password}</p>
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
                  <span>Signing In...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </button>
          </form>

          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => {
                setEmail("patient@schedula.com");
                setPassword("123456");
              }}
              className="p-3 border border-slate-100 rounded-xl text-left bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all focus:outline-none"
            >
              <h4 className="text-xs font-bold text-slate-700">Patient demo</h4>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">patient@schedula.com</p>
            </button>

            <button 
              onClick={() => {
                setEmail("doctor@schedula.com");
                setPassword("123456");
              }}
              className="p-3 border border-slate-100 rounded-xl text-left bg-slate-50 hover:bg-slate-100 hover:border-slate-200 transition-all focus:outline-none"
            >
              <h4 className="text-xs font-bold text-slate-700">Doctor demo</h4>
              <p className="text-[10px] text-slate-400 font-medium mt-0.5">doctor@schedula.com</p>
            </button>
          </div>

          <div className="border-t border-slate-100 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p className="text-slate-500">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-teal-700 hover:underline font-bold">
                Create account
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
