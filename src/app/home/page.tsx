"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { 
  Search, 
  Filter, 
  Star, 
  Award, 
  Clock, 
  CreditCard, 
  ArrowLeft, 
  ArrowRight, 
  Download, 
  CheckCircle, 
  Calendar, 
  ShieldCheck, 
  AlertCircle, 
  X, 
  LogOut, 
  User, 
  Sparkles,
  ChevronRight,
  Info,
  Activity,
  QrCode,
  Smartphone,
  Check,
  Percent,
  Upload
} from "lucide-react";
import { doctors, Doctor } from "@/lib/mock-data/doctors";
import { generateAppointmentPDF, AppointmentPDFData } from "@/lib/pdf-generator";
import Logo from "@/components/Logo";

function DoctorAvatar({ doc }: { doc: Doctor }) {
  const [imgFailed, setImgFailed] = useState(false);
  
  if (doc.avatarUrl && !imgFailed) {
    return (
      <img 
        src={doc.avatarUrl} 
        alt={doc.name} 
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    );
  }
  
  return (
    <div className={`h-full w-full bg-gradient-to-br ${doc.avatarColor} text-white flex items-center justify-center font-bold text-lg`}>
      {doc.name.split(" ")[1]?.charAt(0) || doc.name.charAt(4) || "D"}
    </div>
  );
}

function HomePortal() {
  const router = useRouter();
  const searchParams = useSearchParams();

  
  const [userName, setUserName] = useState("Guest Patient");
  const [userEmail, setUserEmail] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const logged = localStorage.getItem("userLoggedIn") === "true";
      if (logged) {
        setIsLoggedIn(true);
        setUserName(localStorage.getItem("userName") || "Patient");
        setUserEmail(localStorage.getItem("userEmail") || "");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userLoggedIn");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    localStorage.removeItem("userPhone");
    setIsLoggedIn(false);
    setUserName("Guest Patient");
    setUserEmail("");
    router.push("/");
  };

  
  const [searchQuery, setSearchQuery] = useState(searchParams.get("search") || "");
  const [specialtyFilter, setSpecialtyFilter] = useState(searchParams.get("specialty") || "all");
  const [expFilter, setExpFilter] = useState("all"); 
  const [feeFilter, setFeeFilter] = useState("all"); 
  const [ratingFilter, setRatingFilter] = useState("all"); 

  
  const resetFilters = () => {
    setSearchQuery("");
    setSpecialtyFilter("all");
    setExpFilter("all");
    setFeeFilter("all");
    setRatingFilter("all");
  };

  
  const filteredDoctors = useMemo(() => {
    return doctors.filter((doc) => {
      
      const matchesSearch = 
        doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.credentials.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());

      
      const matchesSpecialty = 
        specialtyFilter === "all" || 
        doc.specialty.toLowerCase() === specialtyFilter.toLowerCase();

      
      let matchesExp = true;
      if (expFilter === "10+") {
        matchesExp = doc.experienceYears >= 10;
      } else if (expFilter === "15+") {
        matchesExp = doc.experienceYears >= 15;
      }

      
      let matchesFee = true;
      if (feeFilter === "600") {
        matchesFee = doc.consultationFee <= 600;
      } else if (feeFilter === "900") {
        matchesFee = doc.consultationFee <= 900;
      } else if (feeFilter === "1200") {
        matchesFee = doc.consultationFee <= 1200;
      }

      
      let matchesRating = true;
      if (ratingFilter === "4.8+") {
        matchesRating = doc.rating >= 4.8;
      } else if (ratingFilter === "4.9+") {
        matchesRating = doc.rating >= 4.9;
      }

      return matchesSearch && matchesSpecialty && matchesExp && matchesFee && matchesRating;
    });
  }, [searchQuery, specialtyFilter, expFilter, feeFilter, ratingFilter]);

  
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingStep, setBookingStep] = useState(1); 

  
  const [bookingDate, setBookingDate] = useState("");
  const [bookingSlot, setBookingSlot] = useState("");
  const [patientName, setPatientName] = useState("");
  const [patientAge, setPatientAge] = useState("");
  const [patientGender, setPatientGender] = useState("Male");
  const [patientPhone, setPatientPhone] = useState("");
  const [patientEmail, setPatientEmail] = useState("");
  const [consultReason, setConsultReason] = useState("");

  
  const [uploadedReportName, setUploadedReportName] = useState("");
  const [reportUploadError, setReportUploadError] = useState("");

  
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState("");
  const [discountValue, setDiscountValue] = useState(0);
  const [promoError, setPromoError] = useState("");

  
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showOffersPanel, setShowOffersPanel] = useState(false);
  const [showOrdersHistory, setShowOrdersHistory] = useState(false);
  const [userBookedAppointments, setUserBookedAppointments] = useState<any[]>([]);

  
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("bookedAppointments");
      if (stored) {
        try {
          setUserBookedAppointments(JSON.parse(stored));
        } catch (e) {
          setUserBookedAppointments([]);
        }
      }
    }
  }, []);

  
  useEffect(() => {
    if (selectedDoctor) {
      if (isLoggedIn) {
        setPatientName(localStorage.getItem("userName") || "");
        setPatientEmail(localStorage.getItem("userEmail") || "");
        setPatientPhone(localStorage.getItem("userPhone") || "");
      } else {
        setPatientName("");
        setPatientEmail("");
        setPatientPhone("");
      }
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setBookingDate(tomorrow.toISOString().split("T")[0]);
      setBookingSlot("");
      setBookingStep(1);
    }
  }, [selectedDoctor, isLoggedIn]);

  
  const [activePaymentTab, setActivePaymentTab] = useState<"upi" | "card">("upi"); 
  
  
  const [upiSubTab, setUpiSubTab] = useState<"qr" | "id">("qr"); 
  const [upiId, setUpiId] = useState("");
  const [isUpiVerified, setIsUpiVerified] = useState(false);
  const [upiCountdown, setUpiCountdown] = useState(300); 

  
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVV, setCardCVV] = useState("");
  const [paymentFocusedField, setPaymentFocusedField] = useState<string>("");

  
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (selectedDoctor && bookingStep === 3 && activePaymentTab === "upi") {
      setUpiCountdown(300);
      timer = setInterval(() => {
        setUpiCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [selectedDoctor, bookingStep, activePaymentTab]);

  const formatCountdown = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  
  const [step1Error, setStep1Error] = useState("");
  const [formErrors, setFormErrors] = useState<{
    patientName?: string;
    patientAge?: string;
    patientPhone?: string;
    patientEmail?: string;
    reason?: string;
  }>({});
  const [paymentErrors, setPaymentErrors] = useState<{
    cardName?: string;
    cardNumber?: string;
    cardExpiry?: string;
    cardCVV?: string;
    upiId?: string;
  }>({});

  
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  
  const [receiptData, setReceiptData] = useState<AppointmentPDFData | null>(null);

  
  const availableDates = useMemo(() => {
    const dates = [];
    const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    
    for (let i = 1; i <= 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push({
        iso: d.toISOString().split("T")[0],
        dayName: weekday[d.getDay()],
        monthName: months[d.getMonth()],
        dateNum: d.getDate(),
        formatted: `${d.getDate()} ${months[d.getMonth()]} (${weekday[d.getDay()]})`
      });
    }
    return dates;
  }, []);

  
  const handleMedicalReportChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReportUploadError("");
    const file = e.target.files?.[0];
    if (!file) return;

    
    const limitBytes = 10 * 1024 * 1024; 
    if (file.size > limitBytes) {
      setReportUploadError("File size exceeds 10MB. Please choose a smaller report.");
      return;
    }

    
    const allowedTypes = ["application/pdf", "image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      setReportUploadError("Unsupported format. Please upload a PDF, JPEG, or PNG file.");
      return;
    }

    setUploadedReportName(file.name);
  };

  
  const handleProceedToStep2 = () => {
    if (!bookingDate || !bookingSlot) {
      setStep1Error("Please select both a consulting date and an available time slot to continue.");
      return;
    }
    setStep1Error("");
    setBookingStep(2);
  };

  const handleProceedToStep3 = () => {
    const errs: typeof formErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    
    if (!patientName.trim()) {
      errs.patientName = "Patient full name is required.";
    } else if (/[0-9]/.test(patientName)) {
      errs.patientName = "Numbers are not allowed in the full name.";
    } else if (!/^[a-zA-Z\s]+$/.test(patientName)) {
      errs.patientName = "Name must only contain alphabetic characters and spaces.";
    }

    if (!patientAge || parseInt(patientAge) <= 0 || parseInt(patientAge) > 120) {
      errs.patientAge = "Please enter a valid age (1-120).";
    }
    if (!patientPhone || !/^[0-9]{10}$/.test(patientPhone)) {
      errs.patientPhone = "Requires exactly 10 numeric digits.";
    }
    if (!patientEmail || !emailRegex.test(patientEmail)) {
      errs.patientEmail = "Requires a valid email address.";
    }
    if (!consultReason.trim()) {
      errs.reason = "Please state a brief reason for consult.";
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setBookingStep(3);
  };

  
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    let matches = value.match(/\d{4,16}/g);
    let match = (matches && matches[0]) || "";
    let parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(" "));
    } else {
      setCardNumber(value);
    }
    
    if (paymentErrors.cardNumber) {
      setPaymentErrors(prev => ({ ...prev, cardNumber: undefined }));
    }
  };

  
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (value.length > 2) {
      setCardExpiry(value.substring(0, 2) + "/" + value.substring(2, 4));
    } else {
      setCardExpiry(value);
    }
    
    if (paymentErrors.cardExpiry) {
      setPaymentErrors(prev => ({ ...prev, cardExpiry: undefined }));
    }
  };

  
  const handleVerifyUPI = () => {
    if (!upiId || !upiId.includes("@")) {
      setPaymentErrors(prev => ({ ...prev, upiId: "Enter a valid UPI ID (e.g. username@upi)" }));
      setIsUpiVerified(false);
      return;
    }
    setPaymentErrors(prev => ({ ...prev, upiId: undefined }));
    setIsUpiVerified(true);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor) return;

    const errs: typeof paymentErrors = {};

    if (activePaymentTab === "card") {
      if (!cardName.trim() || !/^[a-zA-Z\s]+$/.test(cardName)) {
        errs.cardName = "Valid cardholder name is required (letters only).";
      }
      if (cardNumber.replace(/\s/g, "").length !== 16) {
        errs.cardNumber = "Requires standard 16 digit card number.";
      }
      if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        errs.cardExpiry = "Expiry date format must be MM/YY.";
      } else {
        const [month, year] = cardExpiry.split("/").map(Number);
        const currentYearShort = new Date().getFullYear() % 100;
        const currentMonth = new Date().getMonth() + 1;
        
        if (month < 1 || month > 12) {
          errs.cardExpiry = "Month must be between 01 and 12.";
        } else if (year < currentYearShort || (year === currentYearShort && month < currentMonth)) {
          errs.cardExpiry = "Card expiry date is in the past.";
        }
      }
      if (cardCVV.length !== 3 || !/^[0-9]+$/.test(cardCVV)) {
        errs.cardCVV = "CVV must be 3-digit numeric.";
      }
    } else {
      
      if (upiSubTab === "id" && !isUpiVerified) {
        errs.upiId = "Please click 'Verify' to validate your UPI ID first.";
      }
    }

    setPaymentErrors(errs);
    if (Object.keys(errs).length > 0) return;

    
    setIsProcessingPayment(true);

    setTimeout(() => {
      const appointmentId = `APT-${Math.floor(Math.random() * 90000 + 10000)}`;
      const transactionId = `TXN-${Math.floor(Math.random() * 900000000 + 100000000)}`;
      
      const methodLabel = activePaymentTab === "card" 
        ? `Credit Card (•••• ${cardNumber.slice(-4)})`
        : (upiSubTab === "qr" ? "UPI QR Scan Payment" : `UPI ID (${upiId})`);

      const newReceipt: AppointmentPDFData = {
        appointmentId,
        patientName,
        patientAge: parseInt(patientAge),
        patientGender,
        patientPhone,
        patientEmail,
        doctorName: selectedDoctor.name,
        doctorSpecialty: selectedDoctor.specialty,
        doctorHospital: "Schedula Virtual Clinic",
        consultationFee: selectedDoctor.consultationFee,
        date: availableDates.find(d => d.iso === bookingDate)?.formatted || bookingDate,
        timeSlot: bookingSlot,
        reason: consultReason,
        transactionId,
        paymentMethod: methodLabel,
        
        discountAmount: discountValue,
        appliedPromo: appliedPromoCode,
        medicalReportName: uploadedReportName || undefined
      };

      
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem("bookedAppointments");
        let list = [];
        if (stored) {
          try {
            list = JSON.parse(stored);
          } catch (e) {}
        }
        const newRecord = {
          appointmentId,
          doctorName: selectedDoctor.name,
          specialty: selectedDoctor.specialty,
          date: availableDates.find(d => d.iso === bookingDate)?.formatted || bookingDate,
          timeSlot: bookingSlot,
          patientName,
          amountPaid: selectedDoctor.consultationFee - discountValue,
          status: "Confirmed",
          createdAt: new Date().toLocaleString("en-IN")
        };
        list.unshift(newRecord);
        localStorage.setItem("bookedAppointments", JSON.stringify(list));
        setUserBookedAppointments(list);
      }

      setReceiptData(newReceipt);
      setIsProcessingPayment(false);
      setBookingStep(4);
    }, 2000);
  };

  const handleDownloadPDF = () => {
    if (receiptData) {
      generateAppointmentPDF(receiptData);
    }
  };

  const resetBookingWizard = () => {
    setSelectedDoctor(null);
    setBookingStep(1);
    setBookingDate("");
    setBookingSlot("");
    setPatientName("");
    setPatientAge("");
    setPatientGender("Male");
    setPatientPhone("");
    setPatientEmail("");
    setConsultReason("");
    setCardName("");
    setCardNumber("");
    setCardExpiry("");
    setCardCVV("");
    setUpiId("");
    setIsUpiVerified(false);
    setActivePaymentTab("upi"); 
    setUpiSubTab("qr");
    setUploadedReportName("");
    setReportUploadError("");
    setPromoCodeInput("");
    setAppliedPromoCode("");
    setDiscountValue(0);
    setPromoError("");
    setStep1Error("");
    setFormErrors({});
    setPaymentErrors({});
    setReceiptData(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="group">
            <Logo theme="light" className="h-10" showTagline={false} />
          </Link>

          
          <div className="flex items-center gap-6">
            
            
            <button
              onClick={() => setShowOffersPanel(true)}
              className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-teal-600 transition-colors py-1.5 px-3 rounded-lg hover:bg-slate-50"
            >
              <Percent className="h-4.5 w-4.5 text-slate-500 hover:text-teal-600" />
              <span>Offers</span>
            </button>

            
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-1 text-sm font-semibold text-slate-700 hover:text-teal-600 transition-colors py-1.5 px-3 rounded-lg hover:bg-slate-50"
              >
                <User className="h-4.5 w-4.5 text-slate-500" />
                <span>{isLoggedIn ? userName : "User"}</span>
                <span className="text-[10px] ml-0.5 opacity-60">▼</span>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50 animate-fade-in">
                  <button
                    onClick={() => {
                      setShowOrdersHistory(true);
                      setShowUserMenu(false);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-teal-600 transition-colors"
                  >
                    My Orders
                  </button>
                  <div className="border-t border-slate-100 my-1" />
                  {isLoggedIn ? (
                    <button
                      onClick={() => {
                        handleLogout();
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      Log Out
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="block text-left px-4 py-2.5 text-xs font-semibold text-teal-600 hover:bg-slate-50 transition-colors"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        
        <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-teal-800 to-emerald-700 text-white relative overflow-hidden shadow-lg shadow-teal-900/10">
          <div className="absolute right-0 top-0 bottom-0 opacity-10 flex items-center pr-8 pointer-events-none">
            <Activity className="h-48 w-48" />
          </div>
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-semibold tracking-wider uppercase mb-3">
              <Sparkles className="h-3 w-3" />
              <span>Verified Health Practitioner Network</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-left">Consult Certified Doctors Online</h1>
            <p className="text-teal-100 text-xs sm:text-sm mt-2 max-w-lg leading-relaxed text-left">
              Browse ratings, clinical experience, and consultation rates. Reserve instantly, process secured payments, and download certified e-tickets for outpatient records.
            </p>
          </div>
        </div>

        
        <div className="grid lg:grid-cols-12 gap-8">
          
          
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-5 sticky top-20">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <Filter className="h-4 w-4 text-teal-600" />
                  <span>Search Filters</span>
                </span>
                <button 
                  onClick={resetFilters}
                  className="text-xs font-semibold text-slate-400 hover:text-teal-600 transition-colors"
                >
                  Reset All
                </button>
              </div>

              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block text-left">Doctor Name</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search doctor name..."
                    className="w-full pl-8 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50 placeholder-slate-400"
                  />
                  <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-slate-400">
                    <Search className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>

              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block text-left">Specialty</label>
                <select
                  value={specialtyFilter}
                  onChange={(e) => setSpecialtyFilter(e.target.value)}
                  className="w-full border border-slate-200 rounded-lg text-xs py-2 px-2.5 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 bg-slate-50"
                >
                  <option value="all">All Specialties</option>
                  <option value="General Medicine">General Medicine</option>
                  <option value="Dermatology">Dermatology</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Psychiatry">Psychiatry</option>
                </select>
              </div>

              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block text-left">Clinical Experience</label>
                <div className="space-y-1.5 text-left">
                  {[
                    { label: "Any Experience", val: "all" },
                    { label: "10+ Years", val: "10+" },
                    { label: "15+ Years", val: "15+" }
                  ].map((item) => (
                    <label key={item.val} className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 select-none">
                      <input 
                        type="radio" 
                        name="exp"
                        checked={expFilter === item.val}
                        onChange={() => setExpFilter(item.val)}
                        className="h-3.5 w-3.5 border-slate-300 text-teal-600 focus:ring-teal-500/20"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block text-left">Consultation Fee</label>
                <div className="space-y-1.5 text-left">
                  {[
                    { label: "Any Price", val: "all" },
                    { label: "Under Rs. 600", val: "600" },
                    { label: "Under Rs. 900", val: "900" },
                    { label: "Under Rs. 1200", val: "1200" }
                  ].map((item) => (
                    <label key={item.val} className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 select-none">
                      <input 
                        type="radio" 
                        name="fee"
                        checked={feeFilter === item.val}
                        onChange={() => setFeeFilter(item.val)}
                        className="h-3.5 w-3.5 border-slate-300 text-teal-600 focus:ring-teal-500/20"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block text-left">Doctor Rating</label>
                <div className="space-y-1.5 text-left">
                  {[
                    { label: "Any Rating", val: "all" },
                    { label: "4.8★ & Above", val: "4.8+" },
                    { label: "4.9★ & Above", val: "4.9+" }
                  ].map((item) => (
                    <label key={item.val} className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 select-none">
                      <input 
                        type="radio" 
                        name="rating"
                        checked={ratingFilter === item.val}
                        onChange={() => setRatingFilter(item.val)}
                        className="h-3.5 w-3.5 border-slate-300 text-teal-600 focus:ring-teal-500/20"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          
          <section className="lg:col-span-9 space-y-4">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                Showing {filteredDoctors.length} matched health practitioners
              </span>
            </div>

            {filteredDoctors.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-12 text-center shadow-sm">
                <AlertCircle className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-slate-800">No doctors match your filters</h3>
                <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                  Try clearing your search keyword or adjusting price limits in the sidebar.
                </p>
                <button 
                  onClick={resetFilters}
                  className="mt-4 px-4 py-2 bg-teal-600 text-white rounded-lg text-xs font-bold hover:bg-teal-700 transition-colors shadow-md shadow-teal-500/10"
                >
                  Reset Search Criteria
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 gap-6">
                {filteredDoctors.map((doc) => (
                  <div 
                    key={doc.id}
                    className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group hover:border-slate-300/80"
                  >
                    
                    <div className="p-5 space-y-4">
                      
                      <div className="flex items-start gap-4">
                        
                        <div className="h-14 w-14 rounded-xl overflow-hidden shadow-md shrink-0 border border-slate-100 bg-slate-100 relative group-hover:scale-105 transition-transform duration-300">
                          <DoctorAvatar doc={doc} />
                        </div>

                        <div className="text-left min-w-0">
                          <h3 className="font-bold text-slate-900 text-sm tracking-tight truncate flex items-center gap-1 group-hover:text-teal-600 transition-colors">
                            {doc.name}
                          </h3>
                          <p className="text-slate-400 text-[10px] font-semibold tracking-wider uppercase">{doc.specialty}</p>
                          <p className="text-slate-500 text-[11px] font-medium truncate mt-0.5">{doc.credentials}</p>
                        </div>
                      </div>

                      
                      <div className="grid grid-cols-2 gap-2 py-2 px-3 bg-slate-50 rounded-lg border border-slate-100">
                        <div className="flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-teal-600" />
                          <div className="text-left">
                            <p className="text-[10px] text-slate-400 font-medium">Experience</p>
                            <p className="text-[11px] font-bold text-slate-800">{doc.experienceYears} Years</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 border-l border-slate-200 pl-3">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <div className="text-left">
                            <p className="text-[10px] text-slate-400 font-medium">Rating</p>
                            <p className="text-[11px] font-bold text-slate-800">
                              {doc.rating} <span className="text-[9px] text-slate-400 font-normal">({doc.reviewsCount})</span>
                            </p>
                          </div>
                        </div>
                      </div>

                      
                      <p className="text-slate-600 text-xs leading-relaxed text-left line-clamp-2">
                        {doc.bio}
                      </p>

                      
                      <div className="flex items-center gap-1.5 text-[10px] text-teal-600 font-semibold bg-teal-50 px-2 py-1 rounded-md w-fit">
                        <Activity className="h-3 w-3 animate-pulse" />
                        <span>Online Consultation Room</span>
                      </div>
                    </div>

                    
                    <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                      <div className="text-left">
                        <p className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">Fee Per Consult</p>
                        <p className="text-sm font-extrabold text-slate-900">Rs. {doc.consultationFee}</p>
                      </div>

                      <button 
                        onClick={() => setSelectedDoctor(doc)}
                        className="py-2 px-3.5 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-xs font-bold rounded-lg shadow-md shadow-teal-500/5 transition-all flex items-center gap-1.5"
                      >
                        <span>Book Slot</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            
            
            <header className="bg-slate-50 border-b border-slate-100 px-6 py-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">
                  Step {bookingStep} of 4 · Scheduling Consult
                </span>
                <h2 className="text-base font-bold text-slate-900 mt-0.5">
                  Booking with {selectedDoctor.name}
                </h2>
              </div>
              
              <button 
                onClick={resetBookingWizard}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </header>

            
            <div className="p-6">
              
              
              {bookingStep === 1 && (
                <div className="space-y-6">
                  {step1Error && (
                    <div className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-rose-600 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{step1Error}</span>
                    </div>
                  )}

                  
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block text-left">
                      1. Select Consultation Date
                    </label>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {availableDates.map((date) => (
                        <button
                          key={date.iso}
                          type="button"
                          onClick={() => {
                            setBookingDate(date.iso);
                            if (step1Error) setStep1Error("");
                          }}
                          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                            bookingDate === date.iso
                              ? "bg-teal-600 border-teal-600 text-white shadow-md shadow-teal-500/10 scale-105"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <span className="text-[9px] uppercase tracking-wider font-semibold opacity-70">
                            {date.dayName}
                          </span>
                          <span className="text-sm font-extrabold">{date.dateNum}</span>
                          <span className="text-[8px] uppercase tracking-wider font-semibold opacity-70">
                            {date.monthName}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  
                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block text-left">
                      2. Available Booking Slots
                    </label>
                    
                    {bookingDate ? (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                        {selectedDoctor.timeSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setBookingSlot(slot);
                              if (step1Error) setStep1Error("");
                            }}
                            className={`py-2 px-3 rounded-lg border text-xs font-bold text-center transition-all ${
                              bookingSlot === slot
                                ? "bg-teal-50 border-teal-600 text-teal-700 ring-2 ring-teal-600/10"
                                : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="p-6 bg-slate-50 border border-slate-100 rounded-lg text-center text-xs text-slate-400 font-medium">
                        Please choose a consultation date above to unlock doctor time slots.
                      </div>
                    )}
                  </div>

                  
                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    <button
                      onClick={handleProceedToStep2}
                      className="py-2.5 px-5 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-xs font-bold rounded-lg shadow-md shadow-teal-500/10 flex items-center gap-1.5 transition-all"
                    >
                      <span>Proceed to Patient Info</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              
              {bookingStep === 2 && (
                <div className="space-y-4 text-left">
                  <div className="grid sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Patient Full Name
                      </label>
                      <input
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Only alphabetical letters and spaces"
                        className={`w-full py-2 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                          formErrors.patientName ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                        }`}
                      />
                      {formErrors.patientName && <p className="text-rose-500 text-[10px] font-medium mt-1">{formErrors.patientName}</p>}
                    </div>

                    
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Age (Years)
                        </label>
                        <input
                          type="number"
                          value={patientAge}
                          onChange={(e) => setPatientAge(e.target.value)}
                          placeholder="e.g. 34"
                          className={`w-full py-2 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                            formErrors.patientAge ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10"
                          }`}
                        />
                        {formErrors.patientAge && <p className="text-rose-500 text-[10px] font-medium mt-1">{formErrors.patientAge}</p>}
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          Gender
                        </label>
                        <select
                          value={patientGender}
                          onChange={(e) => setPatientGender(e.target.value)}
                          className="w-full py-2 px-2 border border-slate-200 rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500/10 focus:border-teal-500"
                        >
                          <option>Male</option>
                          <option>Female</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Contact Phone Number
                      </label>
                      <input
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value.replace(/[^0-9]/g, "").substring(0, 10))}
                        placeholder="10 digit number"
                        className={`w-full py-2 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                          formErrors.patientPhone ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                        }`}
                      />
                      {formErrors.patientPhone && <p className="text-rose-500 text-[10px] font-medium mt-1">{formErrors.patientPhone}</p>}
                    </div>

                    
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={patientEmail}
                        onChange={(e) => setPatientEmail(e.target.value)}
                        placeholder="For receipt & e-ticket delivery"
                        className={`w-full py-2 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                          formErrors.patientEmail ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                        }`}
                      />
                      {formErrors.patientEmail && <p className="text-rose-500 text-[10px] font-medium mt-1">{formErrors.patientEmail}</p>}
                    </div>
                  </div>

                  
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Reason for Consultation / Symptoms
                    </label>
                    <textarea
                      value={consultReason}
                      onChange={(e) => setConsultReason(e.target.value)}
                      placeholder="Describe symptoms briefly (minimum 5 words)..."
                      rows={2}
                      className={`w-full py-2 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                        formErrors.reason ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                      }`}
                    />
                    {formErrors.reason && <p className="text-rose-500 text-[10px] font-medium mt-1">{formErrors.reason}</p>}
                  </div>

                  
                  <div className="pt-2 border-t border-slate-100">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                      Upload Medical History / Previous Doctor Report (Optional)
                    </label>
                    
                    <div className="mt-1.5 flex items-center gap-3">
                      <label 
                        htmlFor="medical-report-file" 
                        className="cursor-pointer py-2.5 px-4 border border-teal-600/30 text-teal-700 bg-teal-50 hover:bg-teal-100 active:scale-98 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Choose File</span>
                        <input 
                          id="medical-report-file" 
                          type="file" 
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={handleMedicalReportChange}
                          className="hidden"
                        />
                      </label>

                      {uploadedReportName ? (
                        <div className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 transition-colors animate-scale-up">
                          <span className="max-w-[220px] truncate">{uploadedReportName}</span>
                          <button 
                            type="button" 
                            onClick={() => setUploadedReportName("")}
                            className="p-0.5 rounded-full hover:bg-slate-300 text-slate-400 hover:text-rose-600 transition-colors"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-400 italic">No document attached (Max 10MB, PDF/JPEG/PNG)</span>
                      )}
                    </div>
                    {reportUploadError && <p className="text-rose-500 text-[10px] font-bold mt-1.5">{reportUploadError}</p>}
                  </div>

                  
                  <div className="flex justify-between pt-4 border-t border-slate-100 mt-6">
                    <button
                      onClick={() => setBookingStep(1)}
                      className="py-2 px-4 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>
                    <button
                      onClick={handleProceedToStep3}
                      className="py-2.5 px-5 bg-teal-600 hover:bg-teal-700 active:scale-95 text-white text-xs font-bold rounded-lg shadow-md shadow-teal-500/10 flex items-center gap-1.5 transition-all"
                    >
                      <span>Proceed to Payment</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              
              {bookingStep === 3 && (
                <div className="space-y-5">
                  
                  <div className="flex rounded-lg bg-slate-100 p-1 border border-slate-200" role="tablist">
                    <button
                      role="tab"
                      aria-selected={activePaymentTab === "upi"}
                      onClick={() => setActivePaymentTab("upi")}
                      className={`flex-1 rounded-md py-2 text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        activePaymentTab === "upi"
                          ? "bg-white text-teal-700 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <QrCode className="h-4 w-4" />
                      <span>UPI / QR Code (Default)</span>
                    </button>
                    <button
                      role="tab"
                      aria-selected={activePaymentTab === "card"}
                      onClick={() => setActivePaymentTab("card")}
                      className={`flex-1 rounded-md py-2 text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                        activePaymentTab === "card"
                          ? "bg-white text-teal-700 shadow-sm"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      <CreditCard className="h-4 w-4" />
                      <span>Credit / Debit Card</span>
                    </button>
                  </div>

                  
                  <div className="p-4 border border-slate-200 rounded-xl bg-white shadow-inner">
                    
                    
                    {activePaymentTab === "upi" && (
                      <div className="space-y-4">
                        
                        <div className="flex justify-center gap-6 border-b border-slate-100 pb-3">
                          <button
                            type="button"
                            onClick={() => setUpiSubTab("qr")}
                            className={`text-xs font-bold pb-1.5 border-b-2 transition-all ${
                              upiSubTab === "qr" ? "border-teal-600 text-teal-600" : "border-transparent text-slate-400 hover:text-slate-600"
                            }`}
                          >
                            Scan QR Code
                          </button>
                          <button
                            type="button"
                            onClick={() => setUpiSubTab("id")}
                            className={`text-xs font-bold pb-1.5 border-b-2 transition-all ${
                              upiSubTab === "id" ? "border-teal-600 text-teal-600" : "border-transparent text-slate-400 hover:text-slate-600"
                            }`}
                          >
                            Enter UPI ID / VPA
                          </button>
                        </div>

                        
                        {upiSubTab === "qr" && (
                          <div className="flex flex-col items-center space-y-4 py-2">
                            
                            <div className="relative p-3 bg-white border-2 border-dashed border-teal-500/30 rounded-xl shadow-md group">
                              <div className="absolute -top-1 -left-1 w-4 h-4 border-t-2 border-l-2 border-teal-600" />
                              <div className="absolute -top-1 -right-1 w-4 h-4 border-t-2 border-r-2 border-teal-600" />
                              <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-2 border-l-2 border-teal-600" />
                              <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-2 border-r-2 border-teal-600" />

                              
                              <svg width="130" height="130" viewBox="0 0 100 100" className="opacity-95">
                                <rect x="5" y="5" width="25" height="25" rx="2" fill="#0f172a" />
                                <rect x="10" y="10" width="15" height="15" rx="1" fill="white" />
                                <rect x="14" y="14" width="7" height="7" fill="#0d9488" />

                                <rect x="70" y="5" width="25" height="25" rx="2" fill="#0f172a" />
                                <rect x="75" y="10" width="15" height="15" rx="1" fill="white" />
                                <rect x="79" y="79" width="7" height="7" fill="#0d9488" strokeWidth="0" />

                                <rect x="5" y="70" width="25" height="25" rx="2" fill="#0f172a" />
                                <rect x="10" y="75" width="15" height="15" rx="1" fill="white" />
                                <rect x="14" y="79" width="7" height="7" fill="#0d9488" />

                                <rect x="36" y="6" width="6" height="6" fill="#1e293b" />
                                <rect x="48" y="12" width="6" height="6" fill="#0d9488" />
                                <rect x="58" y="8" width="6" height="6" fill="#1e293b" />
                                
                                <rect x="36" y="22" width="12" height="6" fill="#0d9488" />
                                <rect x="54" y="20" width="6" height="12" fill="#1e293b" />

                                <rect x="6" y="36" width="6" height="18" fill="#1e293b" />
                                <rect x="18" y="44" width="12" height="6" fill="#0d9488" />
                                <rect x="36" y="38" width="6" height="6" fill="#1e293b" />
                                <rect x="46" y="44" width="12" height="12" fill="#0d9488" />
                                <rect x="64" y="36" width="6" height="6" fill="#1e293b" />

                                <rect x="74" y="36" width="6" height="12" fill="#0d9488" />
                                <rect x="86" y="44" width="8" height="6" fill="#1e293b" />

                                <rect x="36" y="58" width="6" height="12" fill="#0d9488" />
                                <rect x="48" y="62" width="18" height="6" fill="#1e293b" />
                                <rect x="70" y="56" width="12" height="6" fill="#0d9488" />

                                <rect x="36" y="76" width="12" height="6" fill="#1e293b" />
                                <rect x="54" y="74" width="6" height="18" fill="#0d9488" />
                                <rect x="70" y="78" width="18" height="12" fill="#1e293b" />
                                <rect x="80" y="70" width="8" height="6" fill="#0d9488" />

                                <rect x="38" y="38" width="24" height="24" rx="4" fill="white" stroke="#0d9488" strokeWidth="2" />
                                <path d="M50 43 V53 M45 48 H55" stroke="#10b981" strokeWidth="3" strokeLinecap="round" />
                              </svg>
                            </div>

                            <div className="text-center">
                              <p className="text-xs font-bold text-slate-800">Scan QR Code using any UPI App</p>
                              <p className="text-[10px] text-slate-400 mt-1">GPay, PhonePe, Paytm, BHIM and all banking apps</p>
                            </div>

                            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-700 border border-teal-100 rounded-full text-xs font-bold">
                              <Clock className="h-3.5 w-3.5 text-teal-600 animate-pulse" />
                              <span>Expiration: {formatCountdown(upiCountdown)}</span>
                            </div>
                          </div>
                        )}

                        
                        {upiSubTab === "id" && (
                          <div className="space-y-3 py-4 text-left max-w-md mx-auto">
                            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                              Enter UPI ID / Virtual Payment Address
                            </label>
                            
                            <div className="relative flex gap-2">
                              <div className="relative flex-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                                  <Smartphone className="h-4 w-4" />
                                </div>
                                <input
                                  type="text"
                                  value={upiId}
                                  onChange={(e) => {
                                    setUpiId(e.target.value.trim());
                                    setIsUpiVerified(false);
                                    if (paymentErrors.upiId) setPaymentErrors(prev => ({ ...prev, upiId: undefined }));
                                  }}
                                  placeholder="username@upi"
                                  className={`w-full pl-9 pr-4 py-2 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                                    paymentErrors.upiId ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                                  }`}
                                />
                              </div>
                              <button
                                type="button"
                                onClick={handleVerifyUPI}
                                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shrink-0 transition-colors"
                              >
                                Verify
                              </button>
                            </div>

                            {paymentErrors.upiId && <p className="text-rose-500 text-[10px] font-medium">{paymentErrors.upiId}</p>}
                            
                            {isUpiVerified && (
                              <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold bg-emerald-50 border border-emerald-100 rounded-lg p-2">
                                <Check className="h-4 w-4 bg-emerald-500 text-white rounded-full p-0.5" />
                                <span>Verified Account: {patientName.toUpperCase()}</span>
                              </div>
                            )}

                            <p className="text-[10px] text-slate-400 mt-2">
                              A payment request will be sent to your UPI app. Open the app to complete authorization.
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    
                    {activePaymentTab === "card" && (
                      <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6 items-center">
                          
                          <div className="relative">
                            <div className="w-full aspect-[1.586/1] bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 rounded-xl p-5 text-white border border-slate-700 shadow-xl flex flex-col justify-between overflow-hidden">
                              <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none">
                                <Activity className="h-36 w-36" />
                              </div>
                              
                              <div className="flex justify-between items-start">
                                <div className="h-7 w-10 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-md border border-amber-300 opacity-80" />
                                <span className="text-[10px] font-bold tracking-widest text-teal-400">SECUREPAY</span>
                              </div>

                              <div className="text-center font-mono text-sm tracking-widest py-3">
                                {cardNumber || "•••• •••• •••• ••••"}
                              </div>

                              <div className="flex justify-between items-end text-left font-mono">
                                <div>
                                  <p className="text-[7px] text-slate-500 uppercase">Card Holder</p>
                                  <p className="text-[10px] font-semibold tracking-wider truncate max-w-[120px]">
                                    {cardName.toUpperCase() || "NAME SURNAME"}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[7px] text-slate-500 uppercase">Expires</p>
                                  <p className="text-[10px] font-semibold tracking-wider">
                                    {cardExpiry || "MM/YY"}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-[7px] text-slate-500 uppercase">CVV</p>
                                  <p className="text-[10px] font-semibold tracking-wider">
                                    {paymentFocusedField === "cvv" ? cardCVV : "•••"}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>

                          
                          <div className="space-y-3 text-left">
                            <div>
                              <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                                Cardholder Name
                              </label>
                              <input
                                type="text"
                                value={cardName}
                                onChange={(e) => {
                                  setCardName(e.target.value.replace(/[^a-zA-Z\s]/g, ""));
                                  if (paymentErrors.cardName) setPaymentErrors(prev => ({ ...prev, cardName: undefined }));
                                }}
                                onFocus={() => setPaymentFocusedField("name")}
                                onBlur={() => setPaymentFocusedField("")}
                                placeholder="John Doe"
                                className={`w-full py-1.5 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                                  paymentErrors.cardName ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                                }`}
                              />
                              {paymentErrors.cardName && <p className="text-rose-500 text-[9px] font-medium mt-0.5">{paymentErrors.cardName}</p>}
                            </div>

                            <div>
                              <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                                Card Number
                              </label>
                              <input
                                type="text"
                                value={cardNumber}
                                onChange={handleCardNumberChange}
                                onFocus={() => setPaymentFocusedField("number")}
                                onBlur={() => setPaymentFocusedField("")}
                                placeholder="4111 2222 3333 4444"
                                maxLength={19}
                                className={`w-full py-1.5 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                                  paymentErrors.cardNumber ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                                }`}
                              />
                              {paymentErrors.cardNumber && <p className="text-rose-500 text-[9px] font-medium mt-0.5">{paymentErrors.cardNumber}</p>}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                                  Expiry Date
                                </label>
                                <input
                                  type="text"
                                  value={cardExpiry}
                                  onChange={handleExpiryChange}
                                  onFocus={() => setPaymentFocusedField("expiry")}
                                  onBlur={() => setPaymentFocusedField("")}
                                  placeholder="MM/YY"
                                  maxLength={5}
                                  className={`w-full py-1.5 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                                    paymentErrors.cardExpiry ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                                  }`}
                                />
                                {paymentErrors.cardExpiry && <p className="text-rose-500 text-[9px] font-medium mt-0.5">{paymentErrors.cardExpiry}</p>}
                              </div>

                              <div>
                                <label className="block text-[9px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                                  CVV Code
                                </label>
                                <input
                                  type="password"
                                  value={cardCVV}
                                  onChange={(e) => {
                                    setCardCVV(e.target.value.replace(/[^0-9]/g, "").substring(0, 3));
                                    if (paymentErrors.cardCVV) setPaymentErrors(prev => ({ ...prev, cardCVV: undefined }));
                                  }}
                                  onFocus={() => setPaymentFocusedField("cvv")}
                                  onBlur={() => setPaymentFocusedField("")}
                                  placeholder="•••"
                                  maxLength={3}
                                  className={`w-full py-1.5 px-3 border rounded-lg text-xs bg-slate-50 focus:outline-none focus:ring-2 ${
                                    paymentErrors.cardCVV ? "border-rose-400 focus:ring-rose-500/10" : "border-slate-200 focus:ring-teal-500/10 focus:border-teal-500"
                                  }`}
                                />
                                {paymentErrors.cardCVV && <p className="text-rose-500 text-[9px] font-medium mt-0.5">{paymentErrors.cardCVV}</p>}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  
                  <div className="p-4 border border-slate-200 rounded-xl bg-slate-50/50 text-left space-y-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      Apply Promo Code (Try FIRST01 for 20% discount)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoCodeInput}
                        onChange={(e) => {
                          setPromoCodeInput(e.target.value.toUpperCase());
                          setPromoError("");
                        }}
                        disabled={!!appliedPromoCode}
                        placeholder="Discount code (e.g. FIRST01)"
                        className="flex-1 py-1.5 px-3 border border-slate-200 rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                      />
                      {appliedPromoCode ? (
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedPromoCode("");
                            setDiscountValue(0);
                            setPromoCodeInput("");
                          }}
                          className="px-4 py-1.5 bg-rose-100 hover:bg-rose-200 border border-rose-200 text-rose-700 text-xs font-bold rounded-lg transition-colors"
                        >
                          Remove
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            if (promoCodeInput === "FIRST01") {
                              const calculatedDiscount = selectedDoctor.consultationFee * 0.20;
                              setDiscountValue(calculatedDiscount);
                              setAppliedPromoCode("FIRST01");
                              setPromoError("");
                            } else if (!promoCodeInput.trim()) {
                              setPromoError("Enter a coupon code first.");
                            } else {
                              setPromoError("Invalid code. Try FIRST01.");
                            }
                          }}
                          className="px-4 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors"
                        >
                          Apply
                        </button>
                      )}
                    </div>
                    {promoError && <p className="text-rose-500 text-[10px] font-bold">{promoError}</p>}
                    {appliedPromoCode && (
                      <p className="text-emerald-600 text-[10px] font-extrabold flex items-center gap-1">
                        <Check className="h-3.5 w-3.5 bg-emerald-500 text-white rounded-full p-0.5" />
                        <span>Code FIRST01 Applied! Additional 20% discount (-Rs. {discountValue.toFixed(2)})</span>
                      </p>
                    )}
                  </div>

                  
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs space-y-2 text-left animate-fade-in">
                    <div className="flex justify-between font-medium">
                      <span className="text-slate-500">Teleconsultation Fee ({selectedDoctor.name})</span>
                      <span className="text-slate-800">Rs. {selectedDoctor.consultationFee.toFixed(2)}</span>
                    </div>
                    {discountValue > 0 && (
                      <div className="flex justify-between font-medium text-emerald-600">
                        <span>Promo Coupon Code ({appliedPromoCode})</span>
                        <span>-Rs. {discountValue.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-slate-200 pt-2 font-bold text-sm">
                      <span className="text-slate-800">Grand Total</span>
                      <span className="text-teal-700">Rs. {(selectedDoctor.consultationFee - discountValue).toFixed(2)}</span>
                    </div>
                  </div>

                  
                  <div className="flex justify-between pt-4 border-t border-slate-100 mt-6">
                    <button
                      type="button"
                      disabled={isProcessingPayment}
                      onClick={() => setBookingStep(2)}
                      className="py-2 px-4 border border-slate-200 text-slate-500 hover:text-slate-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all disabled:opacity-50"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>
                    
                    <button
                      type="button"
                      onClick={handlePaymentSubmit}
                      disabled={isProcessingPayment}
                      className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold rounded-lg shadow-md shadow-emerald-500/10 flex items-center gap-1.5 transition-all disabled:opacity-75 disabled:pointer-events-none"
                    >
                      {isProcessingPayment ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Securing slot...</span>
                        </>
                      ) : (
                        <>
                          <ShieldCheck className="h-4 w-4" />
                          <span>Confirm & Pay Rs. {(selectedDoctor.consultationFee - discountValue).toFixed(2)}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              
              {bookingStep === 4 && receiptData && (
                <div className="space-y-6 py-4">
                  
                  <div className="text-center space-y-2">
                    <div className="h-16 w-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
                      <CheckCircle className="h-10 w-10 animate-scale-up" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 tracking-tight">Appointment Secured Successfully!</h3>
                    <p className="text-xs text-slate-500 max-w-sm mx-auto">
                      Thank you, {receiptData.patientName}. Your e-consultation slot is reserved and locked in our clinical registry.
                    </p>
                  </div>

                  
                  <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div className="bg-slate-50 px-4 py-2 text-left border-b border-slate-200 flex justify-between items-center text-[10px] font-bold text-slate-500 tracking-wide uppercase">
                      <span>Booking Ticket Metadata</span>
                      <span className="text-teal-600 font-extrabold">{receiptData.appointmentId}</span>
                    </div>

                    <div className="p-4 grid sm:grid-cols-2 gap-4 text-xs text-left">
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Patient Name</p>
                        <p className="font-bold text-slate-800">{receiptData.patientName} ({receiptData.patientAge} Y/O, {receiptData.patientGender})</p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Consulting Doctor</p>
                        <p className="font-bold text-slate-800">{receiptData.doctorName}</p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Date of Consult</p>
                        <p className="font-bold text-slate-800">{receiptData.date}</p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Reserved Time Slot</p>
                        <p className="font-bold text-slate-800">{receiptData.timeSlot}</p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Transaction Status</p>
                        <p className="font-bold text-emerald-600">PAID via {receiptData.paymentMethod}</p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-slate-400">Amount Paid</p>
                        <p className="font-bold text-teal-700">Rs. {(receiptData.consultationFee - (receiptData.discountAmount || 0)).toFixed(2)}</p>
                      </div>
                      {receiptData.medicalReportName && (
                        <div className="space-y-1.5 sm:col-span-2">
                          <p className="text-slate-400">Medical Report Attached</p>
                          <p className="font-semibold text-emerald-600 flex items-center gap-1.5">
                            <Check className="h-4 w-4 bg-emerald-100 rounded-full p-0.5" />
                            <span>{receiptData.medicalReportName}</span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  
                  <div className="p-4 bg-teal-50 border border-teal-100 rounded-xl flex items-center justify-between gap-4 text-left">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-teal-900">E-consultation Ticket Ready</h4>
                      <p className="text-[10px] text-teal-700 max-w-sm">
                        Download the PDF invoice containing your unique appointment ID, doctor qualifications, discount, and gateway transaction details.
                      </p>
                    </div>

                    <button
                      onClick={handleDownloadPDF}
                      className="py-2 px-3.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-bold shadow-md shadow-teal-500/10 flex items-center gap-1.5 shrink-0 transition-colors"
                    >
                      <Download className="h-4 w-4" />
                      <span>Download PDF</span>
                    </button>
                  </div>

                  
                  <div className="flex justify-center pt-4 border-t border-slate-100 mt-6">
                    <button
                      onClick={resetBookingWizard}
                      className="py-2.5 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors"
                    >
                      Return to Dashboard
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      
      {showOffersPanel && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-left p-6 space-y-4 animate-scale-up">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <span className="text-teal-600 font-bold">🎁</span>
                <span>Exclusive Coupon Deals</span>
              </h3>
              <button 
                onClick={() => setShowOffersPanel(false)} 
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-100 rounded-xl space-y-2 relative overflow-hidden">
                <div className="absolute right-0 top-0 opacity-5 pointer-events-none">
                  <Percent className="h-24 w-24" />
                </div>
                <span className="text-[9px] font-bold bg-teal-600 text-white px-2 py-0.5 rounded uppercase tracking-wider">
                  First consultation
                </span>
                <h4 className="text-sm font-extrabold text-slate-800 mt-1">Get Flat 20% Discount</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Use coupon code **FIRST01** during booking to save 20% on any general physician or super-specialist consultations.
                </p>
                
                <div className="flex items-center gap-2 pt-2">
                  <span className="px-3 py-1 bg-white border border-teal-200 text-teal-700 font-mono font-bold text-xs rounded-md shadow-sm select-all">
                    FIRST01
                  </span>
                  <button
                    onClick={() => {
                      setPromoCodeInput("FIRST01");
                      
                      setShowOffersPanel(false);
                    }}
                    className="py-1 px-3 bg-teal-600 text-white rounded-md text-[10px] font-bold hover:bg-teal-700 transition-colors shadow shadow-teal-600/10"
                  >
                    Auto Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      
      {showOrdersHistory && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-left p-6 space-y-4 animate-scale-up">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <span>📋</span>
                <span>My Consultations History</span>
              </h3>
              <button 
                onClick={() => setShowOrdersHistory(false)} 
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {userBookedAppointments.length === 0 ? (
              <div className="p-8 text-center text-slate-400 italic text-xs">
                No consultations booked yet. Select a doctor to secure your first slot!
              </div>
            ) : (
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {userBookedAppointments.map((apt, index) => (
                  <div key={index} className="p-3 border border-slate-100 rounded-lg bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-slate-800">{apt.doctorName}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{apt.specialty}</p>
                      </div>
                      <span className="text-[10px] font-bold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100">
                        {apt.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-100/60 text-[11px] text-slate-500">
                      <div>
                        <span className="font-semibold text-slate-400">Patient:</span> {apt.patientName}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-400">Slot:</span> {apt.date} · {apt.timeSlot}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-400">Paid Amount:</span> Rs. {apt.amountPaid.toFixed(2)}
                      </div>
                      <div className="text-[10px] text-right font-mono text-slate-400 uppercase">
                        {apt.appointmentId}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                onClick={() => setShowOrdersHistory(false)}
                className="py-1.5 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      
      <footer className="bg-white border-t border-slate-200 py-6 mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Schedula Care Network. All rights reserved. Registered under Digital Clinical standards.</p>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/admin" className="hover:underline">Operations Panel</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 border-4 border-teal-600/30 border-t-teal-600 rounded-full animate-spin" />
          <p className="text-sm font-semibold text-slate-500">Loading Schedula Portal...</p>
        </div>
      </div>
    }>
      <HomePortal />
    </Suspense>
  );
}
