import { jsPDF } from "jspdf";

export interface AppointmentPDFData {
  appointmentId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientPhone: string;
  patientEmail: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorHospital: string;
  consultationFee: number;
  date: string;
  timeSlot: string;
  reason: string;
  transactionId: string;
  paymentMethod: string;
  discountAmount?: number;
  appliedPromo?: string;
  medicalReportName?: string;
}

export function generateAppointmentPDF(data: AppointmentPDFData) {
  if (typeof window === "undefined") return;

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  doc.setDrawColor(220, 226, 222);
  doc.setLineWidth(0.5);
  doc.rect(6, 6, 198, 285);

  doc.setFillColor(14, 107, 86);
  doc.rect(6, 6, 198, 32, "F");

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(255, 255, 255);
  doc.circle(16.5, 18, 3.5, "F");
  doc.circle(23.5, 18, 3.5, "F");
  doc.triangle(13.1, 19.8, 26.9, 19.8, 20, 27, "F");

  doc.setDrawColor(14, 107, 86);
  doc.setLineWidth(0.65);
  
  doc.line(14.5, 20, 17.5, 20);
  doc.line(17.5, 20, 19, 16.5);
  doc.line(19, 16.5, 20.5, 23.5);
  doc.line(20.5, 23.5, 22, 15.5);
  doc.line(22, 15.5, 23.5, 20);
  doc.line(23.5, 20, 25.5, 20);

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("SCHEDULA HEALTHCARE", 32, 19);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("24/7 Premium Digital Consultations & Online Care Room", 32, 25);
  doc.text("ISO 9001:2015 Certified Virtual Health Network", 32, 30);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Receipt Date: ${new Date().toLocaleDateString("en-IN")}`, 148, 19);
  doc.text("Invoice Mode: E-Receipt", 148, 24);
  doc.setFont("helvetica", "bold");
  doc.text("PAYMENT RECEIPT", 148, 30);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("APPOINTMENT CONFIRMATION SUMMARY", 16, 50);

  doc.setFillColor(209, 250, 229);
  doc.rect(152, 45, 42, 8, "F");
  doc.setDrawColor(16, 185, 129);
  doc.rect(152, 45, 42, 8, "D");
  doc.setTextColor(6, 95, 70);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("CONFIRMED & PAID", 157, 50.5);

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(12, 56, 186, 44, "FD");

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Appointment ID:", 18, 65);
  doc.text("Date of Consultation:", 18, 73);
  doc.text("Consultation Time:", 18, 81);
  doc.text("Reason for Visit:", 18, 89);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.text(data.appointmentId, 62, 65);
  doc.text(data.date, 62, 73);
  doc.text(data.timeSlot, 62, 81);
  doc.text(data.reason || "General Checkup & Wellness Visit", 62, 89);

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.text("Transaction ID:", 114, 65);
  doc.text("Payment Mode:", 114, 73);
  doc.text("Gateway Provider:", 114, 81);
  doc.text("Booking Status:", 114, 89);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.text(data.transactionId, 148, 65);
  doc.text(data.paymentMethod, 148, 73);
  doc.text("Schedula Pay Secure", 148, 81);
  doc.setTextColor(16, 185, 129);
  doc.setFont("helvetica", "bold");
  doc.text("SUCCESS / CAPTURED", 148, 89);

  doc.setTextColor(14, 107, 86);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("PATIENT INFORMATION", 16, 113);
  doc.setDrawColor(14, 107, 86);
  doc.setLineWidth(0.3);
  doc.line(12, 115, 198, 115);

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Full Name:", 18, 123);
  doc.text("Age / Gender:", 18, 131);
  doc.text("Contact Email:", 18, 139);
  doc.text("Contact Phone:", 18, 147);
  doc.text("Medical Report:", 18, 155);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.text(data.patientName, 60, 123);
  doc.text(`${data.patientAge} Years  /  ${data.patientGender}`, 60, 131);
  doc.text(data.patientEmail, 60, 139);
  doc.text(`+91 ${data.patientPhone}`, 60, 147);
  
  if (data.medicalReportName) {
    doc.setTextColor(14, 107, 86);
    doc.setFont("helvetica", "bold");
    doc.text(`Attached (${data.medicalReportName})`, 60, 155);
  } else {
    doc.setTextColor(100, 116, 139);
    doc.setFont("helvetica", "italic");
    doc.text("None Provided", 60, 155);
  }

  doc.setTextColor(14, 107, 86);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("DOCTOR & VIRTUAL CLINIC DETAILS", 16, 166);
  doc.line(12, 168, 198, 168);

  doc.setTextColor(100, 116, 139);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("Consulting Doctor:", 18, 176);
  doc.text("Specialization:", 18, 184);
  doc.text("Associated Facility:", 18, 192);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.text(data.doctorName, 62, 176);
  doc.text(data.doctorSpecialty, 62, 184);
  doc.text("Schedula Digital Consultation Care Portal", 62, 192);

  doc.setTextColor(14, 107, 86);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("CHARGES & INVOICING DETAILS", 16, 205);
  doc.line(12, 207, 198, 207);

  doc.setFillColor(241, 245, 249);
  doc.rect(12, 211, 186, 8, "F");
  doc.setTextColor(71, 85, 105);
  doc.setFont("helvetica", "bold");
  doc.text("Fee Particulars", 18, 216.5);
  doc.text("Rate (INR)", 125, 216.5);
  doc.text("Tax Details", 152, 216.5);
  doc.text("Subtotal", 178, 216.5);

  doc.setTextColor(15, 23, 42);
  doc.setFont("helvetica", "normal");
  doc.text(`Teleconsultation Fee (${data.doctorName})`, 18, 226);
  doc.text(`Rs. ${data.consultationFee.toFixed(2)}`, 125, 226);
  doc.text("0.0% GST", 152, 226);
  doc.text(`Rs. ${data.consultationFee.toFixed(2)}`, 178, 226);
  
  doc.setDrawColor(241, 245, 249);
  doc.setLineWidth(0.2);
  doc.line(12, 230, 198, 230);

  const hasDiscount = data.discountAmount && data.discountAmount > 0;
  
  if (hasDiscount && data.discountAmount) {
    doc.setTextColor(16, 185, 129);
    doc.text(`Promo Discount Applied (${data.appliedPromo || "FIRST01"})`, 18, 236);
    doc.text(`-Rs. ${data.discountAmount.toFixed(2)}`, 125, 236);
    doc.text("20% Coupon", 152, 236);
    doc.text(`-Rs. ${data.discountAmount.toFixed(2)}`, 178, 236);
    
    doc.line(12, 240, 198, 240);

    doc.setFillColor(248, 250, 252);
    doc.rect(12, 244, 186, 10, "F");
    doc.setTextColor(14, 107, 86);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text("Grand Total Amount Paid (Inclusive of Taxes)", 18, 250.5);
    doc.text(`Rs. ${(data.consultationFee - data.discountAmount).toFixed(2)}`, 178, 250.5);

    doc.setTextColor(148, 163, 184);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.text("Notes:", 16, 262);
    doc.text("• This e-consultation booking is subject to terms and policies of Schedula Healthcare.", 16, 266);
    doc.text("• To reschedule or cancel your consultation, please visit your account portal at least 2 hours before the slot.", 16, 270);
    doc.text("• Standard follow-ups are free within 7 days of the first session for valid clinical cases.", 16, 274);

    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.4);
    doc.rect(148, 260, 46, 15);
    
    doc.setTextColor(16, 185, 129);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("DIGITALLY SIGNED", 154, 265);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.text("SCHEDULA PAY GATEWAY", 153, 269);
    
    doc.setFont("helvetica", "italic");
    doc.setFontSize(6);
    doc.text(`Ref ID: TXN-${Math.floor(Math.random() * 900000 + 100000)}`, 151, 273);
  } else {
    doc.setFillColor(248, 250, 252);
    doc.rect(12, 234, 186, 10, "F");
    doc.setTextColor(14, 107, 86);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.text("Grand Total Amount Paid (Inclusive of Taxes)", 18, 240.5);
    doc.text(`Rs. ${data.consultationFee.toFixed(2)}`, 178, 240.5);

    doc.setTextColor(148, 163, 184);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.text("Notes:", 16, 256);
    doc.text("• This e-consultation booking is subject to terms and policies of Schedula Healthcare.", 16, 260);
    doc.text("• To reschedule or cancel your consultation, please visit your account portal at least 2 hours before the slot.", 16, 264);
    doc.text("• Standard follow-ups are free within 7 days of the first session for valid clinical cases.", 16, 268);

    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(0.4);
    doc.rect(148, 254, 46, 15);
    
    doc.setTextColor(16, 185, 129);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text("DIGITALLY SIGNED", 154, 259);
    
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.text("SCHEDULA PAY GATEWAY", 153, 263);
    
    doc.setFont("helvetica", "italic");
    doc.setFontSize(6);
    doc.text(`Ref ID: TXN-${Math.floor(Math.random() * 900000 + 100000)}`, 151, 267);
  }

  doc.save(`Schedula-Appointment-${data.appointmentId}.pdf`);
}
export default generateAppointmentPDF;
