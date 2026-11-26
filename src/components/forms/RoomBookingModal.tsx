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
  Info
} from "lucide-react";

interface RoomBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  room: Room | null;
  allRooms?: Room[];
  defaultBranch?: "branch1" | "branch2";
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
  defaultBranch = "branch1",
}: RoomBookingModalProps) {
  const { isAmharic } = useLanguage();

  const [selectedRoom, setSelectedRoom] = useState<Room | null>(room);
  const [selectedBranch, setSelectedBranch] = useState<"branch1" | "branch2">(defaultBranch);
  
  // Date calculations
  const today = new Date().toISOString().split("T")[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = tomorrowDate.toISOString().split("T")[0];

  const [checkInDate, setCheckInDate] = useState<string>(today);
  const [checkOutDate, setCheckOutDate] = useState<string>(tomorrow);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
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

  // Branch contact details
  const branchInfo = useMemo(() => {
    if (selectedBranch === "branch2") {
      return {
        name: isAmharic ? "እቴጌ ሆቴል ፪" : "Etege Hotel 2",
        address: isAmharic ? "ደጅ ዘውዱ አባ ኮራን መ. (2PRR+8W)" : "Dej Zewdu Aba koran St, 9837 (2PRR+8W)",
        phone: "+251 960 27 60 90",
        phoneClean: "251960276090",
      };
    }
    return {
      name: isAmharic ? "እቴጌ ሆቴል (ዋናው አራዳ)" : "Etege Hotel (Main Arada)",
      address: isAmharic ? "አራዳ ክ/ከተማ ቀበሌ 01 (መኮንኖች ክበብ አጠገብ)" : "Arada Sub City, Kebele 01 (Near Mekonenoch)",
      phone: "+251 911 96 67 55",
      phoneClean: "251911966755",
    };
  }, [selectedBranch, isAmharic]);

  // Handle WhatsApp Booking
  const handleWhatsAppBooking = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      setErrorMessage(isAmharic ? "እባክዎን ስምዎን እና ስልክ ቁጥርዎን ያስገቡ።" : "Please provide your full name and contact phone number.");
      return;
    }

    const roomTitle = isAmharic && selectedRoom ? selectedRoom.nameAm : (selectedRoom?.name || "Boutique Room");
    const lines = [
      `🛎️ *ETEGE HOTEL ROOM RESERVATION REQUEST*`,
      `-----------------------------------------`,
      `📍 *Branch:* ${branchInfo.name}`,
      `🏨 *Room Type:* ${roomTitle}`,
      `📅 *Check-In:* ${checkInDate}`,
      `📅 *Check-Out:* ${checkOutDate} (${numberOfNights} ${numberOfNights === 1 ? "night" : "nights"})`,
      `👥 *Guests:* ${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
      `💰 *Estimated Rate:* ${estimatedTotalPrice.toLocaleString()} ETB (${selectedRoom?.publishedPricePerNight || 3500} ETB/night)`,
      `-----------------------------------------`,
      `👤 *Guest Name:* ${customerName}`,
      `📞 *Phone:* ${customerPhone}`,
      customerEmail ? `✉️ *Email:* ${customerEmail}` : "",
      specialRequests ? `📝 *Special Requests:* ${specialRequests}` : "",
      `-----------------------------------------`,
      `_Sent from Etege Hotel Official Website Reservation System_`
    ].filter(Boolean);

    const waUrl = `https://wa.me/${branchInfo.phoneClean}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(waUrl, "_blank");
    onClose();
  };

  // Handle Direct API Submit
  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!customerName.trim() || !customerPhone.trim() || !customerEmail.trim()) {
      setErrorMessage(isAmharic ? "እባክዎን ስምዎን፣ ስልክዎን እና ኢሜይልዎን ያስገቡ።" : "Please fill in all required contact details.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        roomId: selectedRoom?.id || "room-general",
        roomName: selectedRoom?.name || "Boutique Deluxe Room",
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        customerPhone: customerPhone.trim(),
        checkInDate,
        checkOutDate,
        adults: Number(adults),
        children: Number(children),
        specialRequests: `[Branch: ${branchInfo.name}] ${specialRequests}`.trim(),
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
      setErrorMessage(isAmharic ? "የኢንተርኔት ግንኙነት ችግር ተፈጥሯል። እባክዎን በዋትስአፕ ወይም በስልክ ይደውሉ።" : "Network error. Please confirm your booking via WhatsApp or phone call.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-charcoal/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-beige/90 overflow-hidden my-6 transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="bg-gradient-to-r from-burgundy via-burgundy-900 to-charcoal text-white px-6 py-4.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border border-gold/40 flex items-center justify-center text-gold">
              <Bed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold tracking-widest text-gold uppercase block">
                {isAmharic ? "የእቴጌ ሆቴል ክፍል ማስያዣ" : "HOTEL ROOM RESERVATION"}
              </span>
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
                {isAmharic ? "የክፍል ማስያዣዎ በተሳካ ሁኔታ ተልኳል!" : "Reservation Request Received!"}
              </h3>
              <p className="text-charcoal/70 text-sm max-w-md mx-auto">
                {isAmharic
                  ? `የእርስዎ የማስያዣ መለያ ቁጥር ${bookingReference} ነው። የሆቴሉ የፊት ለፊት አስተናጋጅ በቅርቡ በስልክ ያረጋግጥልዎታል።`
                  : `Your reservation inquiry reference is ${bookingReference}. Our hotel front desk will contact you promptly to confirm availability and check-in details.`}
              </p>
            </div>

            {/* Reference Card */}
            <div className="p-4 bg-ivory rounded-2xl border border-beige text-xs text-charcoal/80 max-w-sm mx-auto space-y-1.5 text-left">
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "መለያ ቁጥር:" : "Reference:"}</span>
                <span className="font-mono font-bold text-burgundy">{bookingReference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "የክፍል ዓይነት:" : "Room:"}</span>
                <span className="font-semibold">{selectedRoom?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-charcoal/60">{isAmharic ? "የቀናት ብዛት:" : "Stay:"}</span>
                <span>{checkInDate} → {checkOutDate} ({numberOfNights} {numberOfNights === 1 ? "night" : "nights"})</span>
              </div>
              <div className="flex justify-between border-t border-beige/60 pt-1.5 mt-1.5 font-bold">
                <span>{isAmharic ? "የተገመተ ዋጋ:" : "Estimated Rate:"}</span>
                <span className="text-gold-900">{estimatedTotalPrice.toLocaleString()} ETB</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-md transition"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isAmharic ? "በዋትስአፕ ፈጣን ማረጋገጫ ያግኙ" : "Quick Confirm on WhatsApp"}</span>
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
          /* Reservation Form */
          <form onSubmit={handleDirectSubmit} className="p-6 sm:p-7 space-y-5 text-charcoal">
            
            {/* Branch Selector Bar */}
            <div className="bg-ivory rounded-2xl p-3 border border-beige flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <span className="text-charcoal/70 font-semibold whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5 inline mr-1 text-burgundy" />
                {isAmharic ? "ቅርንጫፍ ይምረጡ፡" : "Select Hotel Branch:"}
              </span>
              <div className="flex items-center space-x-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedBranch("branch1")}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-xl font-bold transition text-xs ${
                    selectedBranch === "branch1"
                      ? "bg-burgundy text-white shadow-xs"
                      : "bg-white text-charcoal/70 hover:bg-beige/40 border border-beige"
                  }`}
                >
                  {isAmharic ? "ዋናው አራዳ" : "Main Arada"}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedBranch("branch2")}
                  className={`flex-1 sm:flex-none px-3 py-1.5 rounded-xl font-bold transition text-xs ${
                    selectedBranch === "branch2"
                      ? "bg-burgundy text-white shadow-xs"
                      : "bg-white text-charcoal/70 hover:bg-beige/40 border border-beige"
                  }`}
                >
                  {isAmharic ? "ቅርንጫፍ ፪ (ደጅ ዘውዱ አባ ኮራን)" : "Branch 2 (Dej Zewdu Aba koran)"}
                </button>
              </div>
            </div>

            {/* Room Switcher (if allRooms provided) */}
            {allRooms.length > 1 && (
              <div>
                <label className="block text-xs font-bold text-charcoal/80 mb-1.5">
                  {isAmharic ? "የክፍል ዓይነት ይምረጡ" : "Choose Room or Suite"}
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

            {/* Dates & Guests Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                  <Calendar className="w-3 h-3 inline mr-1 text-burgundy" />
                  {isAmharic ? "መግቢያ ቀን (Check-in)" : "Check-In Date"}
                </label>
                <input
                  type="date"
                  min={today}
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                  <Calendar className="w-3 h-3 inline mr-1 text-burgundy" />
                  {isAmharic ? "መውጫ ቀን (Check-out)" : "Check-Out Date"}
                </label>
                <input
                  type="date"
                  min={checkInDate || today}
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                  <Users className="w-3 h-3 inline mr-1 text-burgundy" />
                  {isAmharic ? "የእንግዶች ብዛት" : "Guests (Adults)"}
                </label>
                <select
                  value={adults}
                  onChange={(e) => setAdults(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                >
                  <option value={1}>1 Adult (አንድ አዋቂ)</option>
                  <option value={2}>2 Adults (ሁለት አዋቂዎች)</option>
                  <option value={3}>3 Adults (ሦስት አዋቂዎች)</option>
                  <option value={4}>4 Adults (አራት አዋቂዎች)</option>
                </select>
              </div>
            </div>

            {/* Estimated Price summary pill */}
            <div className="bg-gold/15 rounded-2xl p-3.5 border border-gold/40 flex items-center justify-between text-xs sm:text-sm">
              <div className="space-y-0.5">
                <span className="font-bold text-charcoal block">
                  {numberOfNights} {numberOfNights === 1 ? (isAmharic ? "ሌሊት ቆይታ" : "Night Stay") : (isAmharic ? "ሌሊቶች ቆይታ" : "Nights Stay")}
                </span>
                <span className="text-[11px] text-charcoal/60">
                  {selectedRoom?.publishedPricePerNight?.toLocaleString() || "3,500"} ETB / {isAmharic ? "ሌሊት (ከነቁርስ)" : "night (incl. breakfast)"}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-burgundy tracking-wider block">
                  {isAmharic ? "የተገመተ ድምር" : "Estimated Total"}
                </span>
                <span className="font-serif text-lg sm:text-xl font-bold text-burgundy">
                  {estimatedTotalPrice.toLocaleString()} ETB
                </span>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-3 pt-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal/60">
                {isAmharic ? "የእንግዳው መረጃ" : "Primary Guest Details"}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                    <User className="w-3 h-3 inline mr-1 text-burgundy" />
                    {isAmharic ? "ሙሉ ስም *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={isAmharic ? "ለምሳሌ፡ ዳዊት በቀለ" : "e.g. Dawit Bekele"}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                    <Phone className="w-3 h-3 inline mr-1 text-burgundy" />
                    {isAmharic ? "ስልክ ቁጥር *" : "Phone Number *"}
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="+251 91 123 4567"
                    className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                  <Mail className="w-3 h-3 inline mr-1 text-burgundy" />
                  {isAmharic ? "ኢሜይል አድራሻ *" : "Email Address *"}
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/70 mb-1">
                  {isAmharic ? "ልዩ ፍላጎት ወይም የአመጣጥ ሰዓት (አማራጭ)" : "Special Requests or Arrival Time (Optional)"}
                </label>
                <textarea
                  rows={2}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder={
                    isAmharic
                      ? "ለምሳሌ፡ ጸጥ ያለ ፎቅ፣ ማታ 4:00 ላይ መድረስ፣ የአየር ማረፊያ መጓጓዣ..."
                      : "e.g., Quiet floor preferred, late check-in at 10 PM, wedding guest..."
                  }
                  className="w-full px-3 py-2 rounded-xl bg-white border border-beige-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/40 resize-none"
                />
              </div>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                {errorMessage}
              </div>
            )}

            {/* Actions: WhatsApp Fast Track + Submit */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {/* WhatsApp Fast Button */}
              <button
                type="button"
                onClick={handleWhatsAppBooking}
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition active:scale-95"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{isAmharic ? "በዋትስአፕ ወዲያውኑ ይያዙ" : "Book Instantly via WhatsApp"}</span>
              </button>

              {/* Direct Form Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-burgundy hover:bg-burgundy-900 text-white font-bold text-xs sm:text-sm shadow-md transition active:scale-95 disabled:opacity-50"
              >
                <span>{isSubmitting ? (isAmharic ? "በመላክ ላይ..." : "Submitting...") : (isAmharic ? "የማስያዣ ጥያቄ ይላኩ" : "Submit Booking Inquiry")}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center pt-1 text-[11px] text-charcoal/50">
              <span>{isAmharic ? "የሆቴል መስተንግዶ ስልክ፡" : "Direct Front Desk:"} </span>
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
