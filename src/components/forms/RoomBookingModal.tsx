"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Room } from "@/types";
import { 
  X, 
  Calendar, 
  Users, 
  Phone, 
  Mail, 
  User, 
  Clock, 
  MapPin, 
  CheckCircle, 
  ChevronRight, 
  Bed, 
  Sparkles,
  Info,
  Building2,
  FileText,
  CreditCard,
  LogOut,
  LogIn,
  ShieldCheck,
  AlertCircle
} from "lucide-react";

interface RoomBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room | null;
  allRooms?: Room[];
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.73C7 10.97 7.9 12.16 8.03 12.33C8.15 12.5 9.8 15.05 12.33 16.14C12.93 16.4 13.4 16.56 13.76 16.67C14.37 16.87 14.92 16.84 15.36 16.77C15.85 16.7 16.86 16.16 17.07 15.57C17.28 14.98 17.28 14.47 17.22 14.37C17.15 14.27 17 14.21 16.76 14.09C16.51 13.97 15.29 13.37 15.06 13.29C14.83 13.2 14.67 13.16 14.51 13.41C14.34 13.65 13.86 14.21 13.72 14.37C13.57 14.54 13.43 14.56 13.18 14.44C12.94 14.31 12.15 14.06 11.22 13.23C10.5 12.58 10.01 11.78 9.87 11.53C9.72 11.29 9.85 11.15 9.98 11.03C10.09 10.92 10.23 10.74 10.35 10.59C10.47 10.45 10.51 10.35 10.59 10.18C10.68 10.02 10.63 9.87 10.57 9.75C10.51 9.63 10.03 8.44 9.83 7.95C9.63 7.47 9.43 7.54 9.27 7.53C9.13 7.52 8.96 7.33 8.53 7.33Z" />
    </svg>
  );
}

export function RoomBookingModal({
  isOpen,
  onClose,
  room,
  allRooms = [],
}: RoomBookingModalProps) {
  const { isAmharic } = useLanguage();

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(room);

  // Exclusive Second Branch Info (Dej Zewdu Aba koran St)
  const branchInfo = useMemo(() => {
    return {
      name: isAmharic ? "እቴጌ ሆቴል ፪ (ቅርንጫፍ ፪)" : "Etege Hotel 2 (Second Branch)",
      address: isAmharic 
        ? "ደጃዝማች ደጅ ዘውዱ አባ ኮራን መ.፣ አዲስ አበባ 9837 (2PRR+8W)" 
        : "Dejazmach Dej Zewdu Aba koran St, Addis Ababa 9837 (2PRR+8W)",
      phone: "+251 911 96 67 55",
      phoneClean: "251911966755",
      secondaryPhone: "+251 960 27 60 90",
    };
  }, [isAmharic]);

  // Date calculations (defaults)
  const today = new Date().toISOString().split("T")[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = tomorrowDate.toISOString().split("T")[0];

  // Check-In Form Fields
  const [checkInDate, setCheckInDate] = useState<string>(today);
  const [arrivalTime, setArrivalTime] = useState<string>("Standard Check-in (2:00 PM – 4:00 PM)");
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [idNumber, setIdNumber] = useState<string>("");
  const [nationality, setNationality] = useState<string>("Ethiopian");
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);

  // Check-Out Form Fields
  const [checkOutDate, setCheckOutDate] = useState<string>(tomorrow);
  const [departureTime, setDepartureTime] = useState<string>("Standard Check-out (11:00 AM)");
  const [purposeOfStay, setPurposeOfStay] = useState<string>("Leisure & Holiday");
  const [emergencyContact, setEmergencyContact] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean>(false);
  const [bookingReference, setBookingReference] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    if (room) {
      setSelectedRoom(room);
    }
  }, [room]);

  useEffect(() => {
    if (isOpen) {
      setSubmissionSuccess(false);
      setErrorMessage("");
    }
  }, [isOpen]);

  // Calculate nights
  const numberOfNights = useMemo(() => {
    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    if (isNaN(checkIn.getTime()) || isNaN(checkOut.getTime())) return 1;
    const diffTime = checkOut.getTime() - checkIn.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }, [checkInDate, checkOutDate]);

  // Calculate estimated total price
  const estimatedTotalPrice = useMemo(() => {
    const pricePerNight = selectedRoom?.publishedPricePerNight || 3500;
    return pricePerNight * numberOfNights;
  }, [selectedRoom, numberOfNights]);

  // Handle WhatsApp Booking with Full Check-In and Check-Out Registration
  const handleWhatsAppBooking = () => {
    if (!customerName.trim() || !customerPhone.trim() || !idNumber.trim()) {
      setErrorMessage(
        isAmharic 
          ? "እባክዎን ስምዎን፣ ስልክዎን እና የመታወቂያ/ፓስፖርት ቁጥርዎን ያስገቡ።" 
          : "Please complete mandatory fields: Full Name, Phone Number, and Government ID/Passport."
      );
      return;
    }

    const roomTitle = isAmharic && selectedRoom ? selectedRoom.nameAm : (selectedRoom?.name || "Boutique Room");
    const lines = [
      `🛎️ *ETEGE HOTEL 2 — GUEST RESERVATION & REGISTRATION*`,
      `----------------------------------------------------`,
      `📍 *Location:* ${branchInfo.name}`,
      `📌 *Address:* ${branchInfo.address}`,
      `🏨 *Room:* ${roomTitle}`,
      ``,
      `📥 *CHECK-IN REGISTRATION:*`,
      `• Check-In Date: ${checkInDate}`,
      `• Estimated Arrival: ${arrivalTime}`,
      `• Guests: ${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
      `• Primary Guest: ${customerName}`,
      `• ID / Passport No: ${idNumber}`,
      `• Nationality / City: ${nationality}`,
      `• Contact Phone: ${customerPhone}`,
      customerEmail ? `• Email: ${customerEmail}` : "",
      ``,
      `📤 *CHECK-OUT REGISTRATION:*`,
      `• Check-Out Date: ${checkOutDate}`,
      `• Expected Departure: ${departureTime}`,
      `• Duration of Stay: ${numberOfNights} ${numberOfNights === 1 ? "Night" : "Nights"}`,
      `• Purpose of Stay: ${purposeOfStay}`,
      emergencyContact ? `• Emergency Contact: ${emergencyContact}` : "",
      specialRequests ? `• Special Requests: ${specialRequests}` : "",
      ``,
      `💰 *ESTIMATED TOTAL RATE:* ${estimatedTotalPrice.toLocaleString()} ETB (${selectedRoom?.publishedPricePerNight || 3500} ETB/night)`,
      `----------------------------------------------------`,
      `_Sent via Official Etege Hotel 2 Reservation Portal_`
    ].filter(Boolean);

    const waUrl = `https://wa.me/${branchInfo.phoneClean}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(waUrl, "_blank");
    onClose();
  };

  // Handle Direct API Submit
  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!customerName.trim() || !customerPhone.trim() || !idNumber.trim()) {
      setErrorMessage(
        isAmharic 
          ? "እባክዎን ስምዎን፣ ስልክዎን እና የመታወቂያ/ፓስፖርት ቁጥርዎን ያስገቡ።" 
          : "Please fill in all mandatory check-in registration fields."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const compiledNotes = [
        `[Branch 2 - Dej Zewdu Aba koran St]`,
        `Arrival Time: ${arrivalTime}`,
        `Departure Time: ${departureTime}`,
        `ID/Passport: ${idNumber}`,
        `Nationality: ${nationality}`,
        `Purpose of Stay: ${purposeOfStay}`,
        emergencyContact ? `Emergency Contact: ${emergencyContact}` : "",
        specialRequests ? `Requests: ${specialRequests}` : "",
      ].filter(Boolean).join(" | ");

      const payload = {
        roomId: selectedRoom?.id || "room-general",
        roomName: selectedRoom?.name || "Boutique Deluxe Room",
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || "guest@etegehotel.com",
        customerPhone: customerPhone.trim(),
        checkInDate,
        checkOutDate,
        adults: Number(adults),
        children: Number(children),
        specialRequests: compiledNotes,
        idNumber: idNumber.trim(),
        nationality: nationality.trim(),
        arrivalTime,
        departureTime,
        purposeOfStay,
        emergencyContact: emergencyContact.trim(),
      };

      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setBookingReference(data.reference || "ETH-RES-" + Math.floor(10000 + Math.random() * 90000));
        setSubmissionSuccess(true);
      } else {
        setErrorMessage(data.message || "Failed to submit reservation. Please try WhatsApp.");
      }
    } catch (err) {
      setErrorMessage(
        isAmharic 
          ? "የኢንተርኔት ግንኙነት ችግር ተፈጥሯል። እባክዎን በዋትስአፕ ወይም በስልክ ይደውሉ።" 
          : "Network error. Please confirm your booking via WhatsApp or phone call."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-charcoal/85 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-beige/90 overflow-hidden my-6 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-burgundy via-burgundy-900 to-charcoal text-white px-6 py-4.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-gold/40 flex items-center justify-center text-gold flex-shrink-0">
              <Bed className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold tracking-widest text-gold uppercase block">
                  {isAmharic ? "እቴጌ ሆቴል ፪ (ቅርንጫፍ ፪) • ክፍል ማስያዣ" : "ETEGE HOTEL 2 • GUEST REGISTRATION"}
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full bg-white/15 text-[9px] font-semibold">
                  Dej Zewdu Aba koran St
                </span>
              </div>
              <h2 className="font-serif text-lg sm:text-xl font-bold leading-tight">
                {isAmharic && selectedRoom ? selectedRoom.nameAm : (selectedRoom?.name || "Boutique Room")}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submissionSuccess ? (
          /* Success Screen */
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-charcoal">
                {isAmharic ? "የክፍል ማስያዣና ምዝገባዎ በተሳካ ሁኔታ ተልኳል!" : "Check-in Registration Received!"}
              </h3>
              <p className="text-charcoal/70 text-sm max-w-md mx-auto">
                {isAmharic
                  ? `የእርስዎ የማስያዣ መለያ ቁጥር ${bookingReference} ነው። በእቴጌ ሆቴል ፪ (ደጅ ዘውዱ አባ ኮራን መ.) የፊት ለፊት አስተናጋጅ በስልክ ያረጋግጥልዎታል።`
                  : `Your reservation reference is ${bookingReference}. The front desk at Etege Hotel 2 (Dej Zewdu Aba koran St) will confirm your room and check-in times.`}
              </p>
            </div>

            {/* Reference Card */}
            <div className="p-4 bg-ivory rounded-2xl border border-beige text-xs text-charcoal/80 max-w-md mx-auto space-y-1.5 text-left">
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "መለያ ቁጥር:" : "Reference:"}</span>
                <span className="font-mono font-bold text-burgundy">{bookingReference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "ሆቴል:" : "Hotel Location:"}</span>
                <span className="font-semibold text-burgundy">Etege Hotel 2 (Dej Zewdu Aba koran St)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "የክፍል ዓይነት:" : "Room:"}</span>
                <span className="font-semibold">{selectedRoom?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "የመግቢያና መውጫ ቀናት:" : "Stay Dates:"}</span>
                <span>{checkInDate} ({arrivalTime}) → {checkOutDate}</span>
              </div>
              <div className="flex justify-between border-t border-beige/60 pt-1.5 mt-1.5 font-bold">
                <span>{isAmharic ? "የተገመተ ጠቅላላ ዋጋ:" : "Estimated Rate:"}</span>
                <span className="text-gold-900 text-sm">{estimatedTotalPrice.toLocaleString()} ETB ({numberOfNights} nights)</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-md transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isAmharic ? "በዋትስአፕ ፈጣን ማረጋገጫ ያግኙ" : "Instant WhatsApp Confirmation"}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-xl bg-charcoal text-white hover:bg-black font-semibold text-xs sm:text-sm transition"
              >
                {isAmharic ? "ዝጋ" : "Close"}
              </button>
            </div>
          </div>
        ) : (
          /* Two-Part Registration Form */
          <form onSubmit={handleDirectSubmit} className="p-6 sm:p-7 space-y-6 text-charcoal max-h-[80vh] overflow-y-auto">
            
            {/* Exclusive Branch 2 Announcement Callout */}
            <div className="bg-ivory rounded-2xl p-3.5 border border-beige/90 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-bold text-charcoal block">
                    {branchInfo.name}
                  </span>
                  <span className="text-charcoal/65 text-[11px]">
                    {branchInfo.address}
                  </span>
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <span className="text-[10px] uppercase font-bold text-burgundy tracking-wider block">
                  {isAmharic ? "ቀጥታ ስልክ" : "Front Desk"}
                </span>
                <span className="font-bold text-xs text-charcoal">{branchInfo.phone}</span>
              </div>
            </div>

            {/* Room Selector if multiple available */}
            {allRooms.length > 1 && (
              <div>
                <label className="block text-xs font-bold text-charcoal/80 mb-1.5">
                  {isAmharic ? "የክፍል ዓይነት ይምረጡ" : "Selected Accommodation"}
                </label>
                <select
                  value={selectedRoom?.id || ""}
                  onChange={(e) => {
                    const found = allRooms.find((r) => r.id === e.target.value);
                    if (found) setSelectedRoom(found);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                >
                  {allRooms.map((r) => (
                    <option key={r.id} value={r.id}>
                      {isAmharic ? r.nameAm : r.name} — {r.publishedPricePerNight?.toLocaleString()} ETB / {isAmharic ? "ሌሊት" : "night"}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* ======================================================== */}
            {/* SECTION 1: MANDATORY CHECK-IN REGISTRATION FORM         */}
            {/* ======================================================== */}
            <div className="p-4.5 rounded-2xl bg-white border border-beige-300 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-beige/70 pb-2">
                <LogIn className="w-4 h-4 text-burgundy" />
                <h3 className="font-serif text-sm font-bold text-charcoal uppercase tracking-wider">
                  {isAmharic ? "1. የመግቢያ ምዝገባ ቅጽ (Check-In Form)" : "1. Check-In Guest Registration Form"}
                </h3>
              </div>

              {/* Check-In Date & Arrival Window */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የመግቢያ ቀን (Check-In Date) *" : "Check-In Date *"}
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የመድረሻ ሰዓት (Arrival Time Window) *" : "Estimated Arrival Window *"}
                  </label>
                  <select
                    value={arrivalTime}
                    onChange={(e) => setArrivalTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  >
                    <option value="Standard Check-in (2:00 PM – 4:00 PM)">Standard Check-in (2:00 PM – 4:00 PM)</option>
                    <option value="Late Afternoon (4:00 PM – 7:00 PM)">Late Afternoon (4:00 PM – 7:00 PM)</option>
                    <option value="Evening Arrival (7:00 PM – 10:00 PM)">Evening Arrival (7:00 PM – 10:00 PM)</option>
                    <option value="Late Night Arrival (After 10:00 PM)">Late Night Arrival (After 10:00 PM)</option>
                    <option value="Early Check-In Request (Before 2:00 PM)">Early Check-In Request (Subject to room availability)</option>
                  </select>
                </div>
              </div>

              {/* Guest Names & Contact */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <User className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የእንግዳው ሙሉ ስም (Primary Guest Name) *" : "Primary Guest Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isAmharic ? "ለምሳሌ፡ ዳዊት ተስፋዬ" : "e.g. Dawit Tesfaye"}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Phone className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "ስልክ ቁጥር (Phone Number) *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+251 91 123 4567"
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>
              </div>

              {/* ID/Passport & Nationality (Mandatory for Hotel Regulation) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <CreditCard className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "መታወቂያ ወይም ፓስፖርት *" : "Gov ID / Passport No. *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder={isAmharic ? "የቀበሌ መታወቂያ / ፓስፖርት" : "Kebele ID / Passport No."}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    {isAmharic ? "ዜግነት ወይም ከተማ *" : "Nationality / City *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={nationality}
                    onChange={(e) => setNationality(e.target.value)}
                    placeholder="Ethiopian / Addis Ababa"
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Users className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የአዋቂዎች ብዛት *" : "Adults Count *"}
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  >
                    <option value={1}>1 Adult</option>
                    <option value={2}>2 Adults</option>
                    <option value={3}>3 Adults</option>
                    <option value={4}>4 Adults</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                  <Mail className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                  {isAmharic ? "ኢሜይል አድራሻ (ለማረጋገጫ ደረሰኝ)" : "Email Address (For Confirmation Receipt)"}
                </label>
                <input
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                />
              </div>

            </div>

            {/* ======================================================== */}
            {/* SECTION 2: MANDATORY CHECK-OUT DETAILS FORM              */}
            {/* ======================================================== */}
            <div className="p-4.5 rounded-2xl bg-white border border-beige-300 shadow-xs space-y-4">
              <div className="flex items-center space-x-2 border-b border-beige/70 pb-2">
                <LogOut className="w-4 h-4 text-burgundy" />
                <h3 className="font-serif text-sm font-bold text-charcoal uppercase tracking-wider">
                  {isAmharic ? "2. የመውጫ መረጃ ቅጽ (Check-Out Details Form)" : "2. Check-Out Details Form"}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Calendar className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የመውጫ ቀን (Check-Out Date) *" : "Check-Out Date *"}
                  </label>
                  <input
                    type="date"
                    min={checkInDate || today}
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    <Clock className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                    {isAmharic ? "የመነሻ ሰዓት (Expected Departure) *" : "Expected Departure Time *"}
                  </label>
                  <select
                    value={departureTime}
                    onChange={(e) => setDepartureTime(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  >
                    <option value="Standard Check-out (11:00 AM)">Standard Check-out (11:00 AM)</option>
                    <option value="Early Morning Departure (Before 8:00 AM)">Early Morning Departure (Before 8:00 AM)</option>
                    <option value="Late Check-out Request (Until 1:00 PM)">Late Check-out Request (Until 1:00 PM)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    {isAmharic ? "የቆይታው ዓላማ (Purpose of Stay) *" : "Purpose of Stay *"}
                  </label>
                  <select
                    value={purposeOfStay}
                    onChange={(e) => setPurposeOfStay(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  >
                    <option value="Leisure & Holiday">Leisure & Holiday (ለመዝናናት)</option>
                    <option value="Wedding / Family Celebration">Wedding / Family Celebration (ለሠርግና ቤተሰብ ድግስ)</option>
                    <option value="Business / Conference">Business / Conference (ለንግድና ስብሰባ)</option>
                    <option value="Official Delegation">Official Delegation (የስራ ልዑክ)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                    {isAmharic ? "የአደጋ ጊዜ ተጠሪ ስም እና ስልክ" : "Emergency Contact Name & Phone"}
                  </label>
                  <input
                    type="text"
                    value={emergencyContact}
                    onChange={(e) => setEmergencyContact(e.target.value)}
                    placeholder="e.g. Almaz Bekele (+251 91 ...)"
                    className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/80 mb-1">
                  {isAmharic ? "ልዩ ፍላጎቶች ወይም ማስታወሻ (አማራጭ)" : "Room Preferences or Special Requests"}
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder={
                    isAmharic
                      ? "ለምሳሌ፡ ጸጥ ያለ ፎቅ፣ የአውሮፕላን ማረፊያ መጓጓዣ፣ ተጨማሪ አልጋ..."
                      : "e.g., Quiet floor preferred, airport transfer assistance, extra pillows..."
                  }
                  className="w-full px-3 py-2 rounded-xl bg-ivory border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40 resize-none"
                />
              </div>

            </div>

            {/* Rate Calculation Summary */}
            <div className="bg-gold/15 rounded-2xl p-4 border border-gold/40 flex items-center justify-between text-xs sm:text-sm">
              <div className="space-y-0.5">
                <span className="font-bold text-charcoal block">
                  {numberOfNights} {numberOfNights === 1 ? (isAmharic ? "ሌሊት ቆይታ" : "Night Stay") : (isAmharic ? "ሌሊቶች ቆይታ" : "Nights Stay")}
                </span>
                <span className="text-[11px] text-charcoal/70">
                  {selectedRoom?.publishedPricePerNight?.toLocaleString() || "3,500"} ETB / {isAmharic ? "ሌሊት (ከነቁርስ)" : "night (incl. breakfast)"}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-burgundy tracking-wider block">
                  {isAmharic ? "የተገመተ ጠቅላላ ክፍያ" : "Estimated Total Rate"}
                </span>
                <span className="font-serif text-lg sm:text-xl font-bold text-burgundy">
                  {estimatedTotalPrice.toLocaleString()} ETB
                </span>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200 flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Actions: WhatsApp Fast Track + Submit */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isAmharic ? "በዋትስአፕ ምዝገባውን ያጠናቁ" : "Complete Registration on WhatsApp"}</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-burgundy hover:bg-burgundy-900 text-white font-bold text-xs sm:text-sm shadow-md transition active:scale-95 disabled:opacity-50"
              >
                <span>{isSubmitting ? (isAmharic ? "በመላክ ላይ..." : "Submitting...") : (isAmharic ? "የምዝገባ ቅጹን ይላኩ" : "Submit Guest Registration")}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center pt-1 text-[11px] text-charcoal/60">
              <span>{isAmharic ? "የእቴጌ ሆቴል ፪ የፊት ለፊት መስተንግዶ ስልክ፡" : "Etege Hotel 2 Front Desk Direct:"} </span>
              <a href={`tel:${branchInfo.phoneClean}`} className="text-burgundy font-bold underline">
                {branchInfo.phone}
              </a>
            </div>

          </form>
        )}

      </div>
    </div>
  );
}
