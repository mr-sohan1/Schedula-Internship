export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  credentials: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  consultationFee: number;
  availableDays: string[];
  timeSlots: string[];
  bio: string;
  location: string;
  hospital: string;
  avatarColor: string;
  avatarUrl: string;
}

export const doctors: Doctor[] = [
  {
    id: "doc-001",
    name: "Dr. Anika Rao",
    specialty: "General Medicine",
    credentials: "MD, DNB (Internal Medicine)",
    experienceYears: 12,
    rating: 4.9,
    reviewsCount: 342,
    consultationFee: 499,
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    timeSlots: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"],
    bio: "Specialist in preventative healthcare, lifestyle disease management, and family medicine. Committed to empathetic and evidence-based patient care.",
    location: "Mumbai",
    hospital: "MaxCare Wellness Clinic, Bandra",
    avatarColor: "from-teal-500 to-emerald-600",
    avatarUrl: "https://img.freepik.com/premium-psd/portrait-smiling-female-doctor-isolated-white-background_944525-22132.jpg?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-002",
    name: "Dr. Martin Cole",
    specialty: "Dermatology",
    credentials: "MD (Dermatology, Venereology & Leprosy)",
    experienceYears: 9,
    rating: 4.8,
    reviewsCount: 198,
    consultationFee: 699,
    availableDays: ["Mon", "Wed", "Fri"],
    timeSlots: ["09:30 AM", "10:30 AM", "11:30 AM", "03:30 PM", "04:30 PM"],
    bio: "Expert in clinical dermatology, acne treatments, skin rejuvenation, and pediatric skin care. Passionate about helping patients build skin confidence.",
    location: "Delhi NCR",
    hospital: "Aura Skin & Hair Clinic, GK-II",
    avatarColor: "from-blue-500 to-indigo-600",
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-003",
    name: "Dr. Sarah Jenkins",
    specialty: "Cardiology",
    credentials: "MD, DM (Cardiology), FACC",
    experienceYears: 18,
    rating: 4.95,
    reviewsCount: 512,
    consultationFee: 1199,
    availableDays: ["Tue", "Thu", "Sat"],
    timeSlots: ["10:00 AM", "11:00 AM", "12:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"],
    bio: "Consultant Interventional Cardiologist. Specializes in advanced coronary treatments, hypertension control, lipid disorders, and heart failure management.",
    location: "Bangalore",
    hospital: "Apex Heart & Vascular Institute",
    avatarColor: "from-rose-500 to-pink-600",
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-004",
    name: "Dr. Kenji Tanaka",
    specialty: "Neurology",
    credentials: "MD, Ph.D. (Neuromedicine)",
    experienceYears: 15,
    rating: 4.75,
    reviewsCount: 164,
    consultationFee: 999,
    availableDays: ["Mon", "Tue", "Thu", "Fri"],
    timeSlots: ["11:00 AM", "12:00 PM", "02:30 PM", "03:30 PM", "05:30 PM"],
    bio: "Specialized in stroke rehabilitation, migraine therapy, sleep disorders, and complex neuromuscular diagnoses with a holistic recovery plan.",
    location: "Tokyo / Online",
    hospital: "Global Neuro Care, Indiranagar",
    avatarColor: "from-purple-500 to-violet-600",
    avatarUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-005",
    name: "Dr. Priya Patel",
    specialty: "Pediatrics",
    credentials: "MD (Pediatrics), DCH, FAAP",
    experienceYears: 10,
    rating: 4.88,
    reviewsCount: 289,
    consultationFee: 599,
    availableDays: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    timeSlots: ["09:00 AM", "10:30 AM", "12:00 PM", "03:00 PM", "04:30 PM", "06:00 PM"],
    bio: "Focused on child development, immunizations, pediatric nutrition, and neonatal care. Creates a comforting environment for children and parents alike.",
    location: "Ahmedabad",
    hospital: "Little Angels Children Hospital",
    avatarColor: "from-amber-500 to-orange-600",
    avatarUrl: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-006",
    name: "Dr. Marcus Vance",
    specialty: "Orthopedics",
    credentials: "MS (Orthopedics), M.Ch (Joint Replacement)",
    experienceYears: 14,
    rating: 4.7,
    reviewsCount: 142,
    consultationFee: 899,
    availableDays: ["Tue", "Wed", "Fri", "Sat"],
    timeSlots: ["10:00 AM", "11:30 AM", "01:30 PM", "02:30 PM", "04:30 PM"],
    bio: "Renowned orthopedic surgeon specializing in arthroscopy, sports injuries, joint reconstruction, and advanced bone-density therapies.",
    location: "Mumbai",
    hospital: "Joint Care Ortho Center, Andheri",
    avatarColor: "from-sky-500 to-blue-600",
    avatarUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=180&h=180"
  },
  {
    id: "doc-007",
    name: "Dr. Emily Stone",
    specialty: "Psychiatry",
    credentials: "MD, Board Certified in Psychiatry & Neurology",
    experienceYears: 11,
    rating: 4.92,
    reviewsCount: 228,
    consultationFee: 799,
    availableDays: ["Mon", "Tue", "Wed", "Thu"],
    timeSlots: ["01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM"],
    bio: "Dedicated mental health advocate. Expertise in anxiety disorders, depression therapy, ADHD, and mindfulness-based cognitive therapies.",
    location: "Pune",
    hospital: "MindSpace Clinic, Koregaon Park",
    avatarColor: "from-violet-500 to-fuchsia-600",
    avatarUrl: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&q=80&w=180&h=180"
  }
];
