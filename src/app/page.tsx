"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import { 
  ShieldCheck, 
  Clock, 
  ChevronRight,
  User,
  HeartPulse,
  Award,
  Video,
  FileText,
  MessageSquare,
  Stethoscope,
  Brain,
  Activity,
  Layers,
  Heart,
  ChevronDown,
  UserCheck,
  CalendarCheck,
  Check
} from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLoggedIn(localStorage.getItem("userLoggedIn") === "true");
    }
  }, []);

  const handleNavClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isLoggedIn) {
      router.push("/home");
    } else {
      router.push("/login");
    }
  };

  const handleConsultNow = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    if (isLoggedIn) {
      router.push("/home");
    } else {
      router.push("/login");
    }
  };

  const handleSpecialtyClick = (path: string) => {
    if (isLoggedIn) {
      router.push(`/home?specialty=${path}`);
    } else {
      router.push("/login");
    }
  };

  const specialtiesList = [
    { name: "Gynaecology", price: "₹749", desc: "Women's wellness and reproductive health care", icon: UserCheck, path: "Gynaecology" },
    { name: "Sexology", price: "₹749", desc: "Sexual health and relationship consultations", icon: Heart, path: "Sexology" },
    { name: "General Medicine", price: "₹699", desc: "Primary health, colds, fevers, and prescriptions", icon: Stethoscope, path: "General Medicine" },
    { name: "Dermatology", price: "₹699", desc: "Acne, hair loss, skin allergies, and aging reviews", icon: Layers, path: "Dermatology" },
    { name: "Psychiatry", price: "₹699", desc: "Therapy, anxiety, stress, and mental well-being", icon: Brain, path: "Psychiatry" },
    { name: "Stomach and Digestion", price: "₹649", desc: "Acid reflux, bloating, and gastrointestinal care", icon: Activity, path: "all" }
  ];

  const testimonials = [
    {
      name: "Abhy",
      age: 33,
      profession: "IT Professional",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=80&h=80",
      quote: "I was really sick and couldn't get out of bed. I talked to the doctor through Schedula and he shared advice in 10 minutes. I even got the medicines delivered on the same day through Schedula, just a WOW experience."
    },
    {
      name: "Preeti",
      age: 26,
      profession: "IT Professional",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=80&h=80",
      quote: "I was in pain and it was really late at night. I wanted help but couldn't go to see the doctor due to lateness of the hour. Consulted online on Schedula and doctor responded immediately."
    },
    {
      name: "Deepak",
      age: 29,
      profession: "traveller",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=80&h=80",
      quote: "I was travelling to a remote place for scuba diving and injured myself. Tough to find doctors around, so did an online consultation on Schedula and hey presto, I have my medicines. Disruptive. Convenient."
    }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-500/20 antialiased">
      
      <header className="bg-white sticky top-3.5 z-50 mt-3.5 mx-auto max-w-7xl rounded-xl border border-slate-100 shadow-sm px-2">
        <div className="w-full px-4 sm:px-6 h-16 flex items-center justify-between">
          
          <div className="flex items-center gap-8">
            <Link href="/" className="group shrink-0">
              <Logo theme="light" className="h-8 w-8" showTagline={false} />
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
              <button 
                onClick={handleNavClick} 
                className="hover:text-teal-700 transition-colors cursor-pointer focus:outline-none"
              >
                Find Doctors
              </button>
              <button 
                onClick={handleNavClick} 
                className="text-teal-700 border-b-2 border-teal-600 pb-5 pt-5 cursor-pointer focus:outline-none"
              >
                Video Consult
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-5 text-slate-500 text-xs font-semibold">
            <Link 
              href="/login" 
              className="bg-teal-700 hover:bg-teal-800 text-white py-2 px-5 rounded-lg font-bold transition-all shadow-md shadow-teal-700/10 shrink-0"
            >
              Login
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-[#A2E8DD] relative overflow-hidden py-10 lg:py-12 text-left mt-2">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/40 border border-white/20 rounded-full text-xs font-semibold text-teal-900">
              <CalendarCheck className="h-3.5 w-3.5" />
              <span>Digital Healthcare Network</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
              Skip the travel!<br />
              Take Online Doctor Consultation
            </h1>
            
            <p className="text-slate-800 text-sm sm:text-base font-semibold">
              Your Health, Our Priority.
            </p>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=60&h=60" 
                  alt="Doctor face" 
                  className="h-8 w-8 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=60&h=60" 
                  alt="Doctor face" 
                  className="h-8 w-8 rounded-full object-cover border-2 border-white shadow-sm"
                />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <span>+5 doctors are online</span>
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 border border-white animate-pulse" />
              </div>
            </div>

            <button
              onClick={() => handleConsultNow()}
              className="bg-teal-700 hover:bg-teal-800 active:scale-98 py-3 px-8 text-white rounded-lg text-sm font-bold shadow-md shadow-teal-900/10 transition-all uppercase tracking-wide cursor-pointer"
            >
              Consult Now
            </button>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-xs font-semibold text-slate-800">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-teal-800" />
                <span>Verified Doctors</span>
              </div>
              <div className="flex items-center gap-2 border-l border-teal-600/30 pl-6">
                <FileText className="h-4 w-4 text-teal-800" />
                <span>Digital Prescription</span>
              </div>
              <div className="flex items-center gap-2 border-l border-teal-600/30 pl-6">
                <MessageSquare className="h-4 w-4 text-teal-800" />
                <span>Free Followup</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="w-full max-w-[270px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
              <img 
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600&h=800" 
                alt="Online consulting female doctor portrait"
                className="h-full w-full object-cover hover:scale-102 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </section>

      <section className="py-16 bg-white text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex justify-between items-end border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">25+ Specialities</h2>
              <p className="text-slate-500 text-xs font-medium mt-1">Consult with top certified practitioners online</p>
            </div>
            
            <button 
              onClick={() => handleConsultNow()}
              className="text-xs font-bold text-slate-600 hover:text-teal-700 transition-colors border border-slate-200 hover:border-teal-600 rounded-lg px-4 py-2 cursor-pointer bg-white"
            >
              See all Specialities
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialtiesList.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <div 
                  key={idx}
                  onClick={() => handleSpecialtyClick(item.path)}
                  className="border border-slate-100 rounded-xl p-5 hover:border-teal-200 hover:shadow-md transition-all cursor-pointer text-left bg-slate-50/50 hover:bg-teal-50/10 flex items-start gap-4 group"
                >
                  <div className="p-3 bg-white rounded-lg border border-slate-100 group-hover:border-teal-200 text-teal-600 shadow-sm shrink-0">
                    <IconComponent className="h-6 w-6" strokeWidth={2.2} />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-teal-700 transition-colors">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-bold bg-teal-50 text-teal-700 px-2 py-0.5 rounded">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <section className="py-16 bg-slate-50/60 border-t border-b border-slate-100 text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Benefits of Online Consultation</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2 border border-slate-100 rounded-xl p-5 bg-white shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
                <span>Consult Top Doctors 24x7</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Connect instantly with a 24x7 specialist or choose to video visit a particular doctor.
              </p>
            </div>

            <div className="space-y-2 border border-slate-100 rounded-xl p-5 bg-white shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
                <span>Convenient and Easy</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Start an instant consultation within 2 minutes or do video consultation at the scheduled time.
              </p>
            </div>

            <div className="space-y-2 border border-slate-100 rounded-xl p-5 bg-white shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
                <span>100% Safe Consultations</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Be assured that your online consultation will be fully private and secured.
              </p>
            </div>

            <div className="space-y-2 border border-slate-100 rounded-xl p-5 bg-white shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
                <span>Similar Clinic Experience</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Experience clinic-like consultation through a video call with the doctor. Video consultation is available only on the Schedula app.
              </p>
            </div>

            <div className="space-y-2 border border-slate-100 rounded-xl p-5 bg-white shadow-sm">
              <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 bg-emerald-100 text-emerald-600 rounded-full p-0.5" />
                <span>Free Follow-up</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Get a valid digital prescription and a 7-day, free follow-up for further clarifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white text-left">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">User Consultation Experiences</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <p className="text-xs text-slate-600 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
                  <img 
                    src={t.avatar} 
                    alt={t.name}
                    className="h-10 w-10 rounded-full object-cover shadow-sm bg-slate-100"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{t.name}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{t.age} yr old {t.profession}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-1.5 pt-4">
            <span className="h-1.5 w-4 rounded-full bg-teal-600" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex flex-col items-center sm:items-start gap-2">
            <Logo theme="dark" className="h-8" showTagline={false} />
            <p className="mt-1 text-slate-500">© {new Date().getFullYear()} Schedula Healthcare. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/home" className="hover:text-white transition-colors">Find Doctors</Link>
            <Link href="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link>
            <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}