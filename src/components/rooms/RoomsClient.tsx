"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Room } from "@/types";
import { RoomBookingModal } from "@/components/forms/RoomBookingModal";
import {
  Bed,
  Users,
  Maximize2,
  Check,
  Calendar,
  Phone,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Coffee,
  Wifi,
  Clock,
  ChevronRight,
  Building2,
  Award
} from "lucide-react";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.73C7 10.97 7.9 12.16 8.03 12.33C8.15 12.5 9.8 15.05 12.33 16.14C12.93 16.4 13.4 16.56 13.76 16.67C14.37 16.87 14.92 16.84 15.36 16.77C15.85 16.7 16.86 16.16 17.07 15.57C17.28 14.98 17.28 14.47 17.22 14.37C17.15 14.27 17 14.21 16.76 14.09C16.51 13.97 15.29 13.37 15.06 13.29C14.83 13.2 14.67 13.16 14.51 13.41C14.34 13.65 13.86 14.21 13.72 14.37C13.57 14.54 13.43 14.56 13.18 14.44C12.94 14.31 12.15 14.06 11.22 13.23C10.5 12.58 10.01 11.78 9.87 11.53C9.72 11.29 9.85 11.15 9.98 11.03C10.09 10.92 10.23 10.74 10.35 10.59C10.47 10.45 10.51 10.35 10.59 10.18C10.68 10.02 10.63 9.87 10.57 9.75C10.51 9.63 10.03 8.44 9.83 7.95C9.63 7.47 9.43 7.54 9.27 7.53C9.13 7.52 8.96 7.33 8.53 7.33Z" />
    </svg>
  );
}

interface RoomsClientProps {
  rooms: Room[];
}

export function RoomsClient({ rooms }: RoomsClientProps) {
  const { isAmharic } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [activeRoom, setActiveRoom] = useState<Room | null>(null);

  // Exclusive Second Branch (Dej Zewdu Aba koran St) Location Information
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

  // Categories
  const categories = [
    { id: "all", label: isAmharic ? "ሁሉም ክፍሎች" : "All Rooms & Suites" },
    { id: "deluxe", label: isAmharic ? "ልዩ ኪንግ ክፍሎች" : "Deluxe King" },
    { id: "executive", label: isAmharic ? "የባለስልጣናት ስዊቶች" : "Executive Suites" },
    { id: "standard", label: isAmharic ? "መደበኛ ክፍሎች" : "Standard Rooms" },
    { id: "suite", label: isAmharic ? "የቤተሰብ ስዊቶች" : "Family Suites" },
  ];

  // Filtered rooms
  const filteredRooms = useMemo(() => {
    if (selectedCategory === "all") return rooms;
    return rooms.filter((r) => r.category === selectedCategory);
  }, [rooms, selectedCategory]);

  const handleOpenBooking = (room: Room) => {
    setActiveRoom(room);
    setBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal flex flex-col font-sans pb-24">
      
      {/* Hero Header Section */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 bg-gradient-to-b from-charcoal via-burgundy-950 to-charcoal text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <Image
            src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1600&q=80"
            alt="Etege Hotel Room Accommodations"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold border border-gold/40 text-xs font-bold tracking-widest uppercase shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-gold" />
            <span>{isAmharic ? "የእቴጌ ሆቴል ፪ ማረፊያ ክፍሎች" : "ETEGE HOTEL 2 ACCOMMODATIONS"}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
            {isAmharic
              ? "ምቹ እረፍት እና ሞቅ ያለ ባህላዊ መስተንግዶ በደጅ ዘውዱ አባ ኮራን"
              : "Restful Heritage Stays on Dej Zewdu Aba koran Street"}
          </h1>

          <p className="text-white/80 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            {isAmharic
              ? "ሁሉም የእንግዳ ማረፊያ ክፍሎች እና ቅንጦት ስዊቶች የሚገኙት በሁለተኛው ቅርንጫፍ (ደጅ ዘውዱ አባ ኮራን መ.) ነው። በኦርቶፔዲክ ኪንግ አልጋ፣ ዘመናዊ መታጠቢያ፣ ፈጣን ዋይፋይና ነፃ የሀበሻ ቁርስ ይደሰቱ።"
              : "All boutique hotel accommodations and executive suites are exclusively hosted at Etege Hotel 2 on Dej Zewdu Aba koran Street. Enjoy orthopedic bedding, en-suite baths, fast Wi-Fi, and free morning Buna breakfast."}
          </p>

          {/* Exclusive Branch Location & Contact Details */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white/95 shadow-xs">
              <MapPin className="w-4 h-4 text-gold" />
              <span><strong>{branchInfo.name}:</strong> {branchInfo.address}</span>
            </div>
            
            <a
              href={`tel:${branchInfo.phoneClean}`}
              className="inline-flex items-center space-x-1.5 bg-burgundy hover:bg-burgundy-800 text-white px-4 py-2 rounded-full font-semibold transition shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{branchInfo.phone}</span>
            </a>

            <a
              href="https://maps.google.com/?q=2PRR+8W+Addis+Ababa"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1.5 bg-white/15 hover:bg-white/25 text-white px-3.5 py-2 rounded-full font-medium transition text-xs"
            >
              <span>{isAmharic ? "ካርታ ላይ ይመልከቱ (2PRR+8W)" : "View on Maps (2PRR+8W)"}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 w-full space-y-12">
        
        {/* Branch 2 Notification Card & Category Filters */}
        <div className="bg-white rounded-3xl shadow-card border border-beige p-5 sm:p-6 space-y-4">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-beige/80 pb-4">
            
            {/* Exclusive Branch Notice */}
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center flex-shrink-0">
                <Building2 className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-burgundy uppercase tracking-wider block">
                  {isAmharic ? "የማረፊያ ክፍሎች መገኛ፡ ቅርንጫፍ ፪ ብቻ" : "ROOM LOCATION: BRANCH 2 EXCLUSIVELY"}
                </span>
                <span className="text-xs text-charcoal/70">
                  {branchInfo.address}
                </span>
              </div>
            </div>

            {/* Check-in / Checkout Info pill */}
            <div className="flex items-center space-x-4 text-xs text-charcoal/70">
              <div className="flex items-center space-x-1 bg-ivory px-3 py-1.5 rounded-full border border-beige">
                <Clock className="w-3.5 h-3.5 text-gold-700" />
                <span>Check-in: <strong>2:00 PM</strong></span>
              </div>
              <div className="flex items-center space-x-1 bg-ivory px-3 py-1.5 rounded-full border border-beige">
                <Clock className="w-3.5 h-3.5 text-gold-700" />
                <span>Check-out: <strong>11:00 AM</strong></span>
              </div>
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar py-1">
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all shadow-xs ${
                  selectedCategory === c.id
                    ? "bg-charcoal text-white shadow-sm"
                    : "bg-ivory text-charcoal/70 hover:bg-white border border-beige"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredRooms.map((room) => {
            return (
              <div
                key={room.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-card border border-beige/80 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Room Image Showcase */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-charcoal/10">
                  <Image
                    src={room.coverImage}
                    alt={room.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  
                  {/* Category Badge & Branch Tag */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-burgundy font-bold text-xs uppercase tracking-wider shadow-sm">
                      {room.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-burgundy/90 text-white font-semibold text-xs backdrop-blur-md border border-gold/40">
                      {isAmharic ? "ቅርንጫፍ ፪ (ደጅ ዘውዱ)" : "Branch 2 Only"}
                    </span>
                  </div>

                  {/* Price Tag Overlay */}
                  <div className="absolute top-4 right-4">
                    <div className="px-3.5 py-1.5 rounded-2xl bg-burgundy/95 backdrop-blur-md text-white shadow-md border border-gold/40 text-right">
                      <span className="font-serif text-lg sm:text-xl font-bold block leading-none">
                        {room.publishedPricePerNight?.toLocaleString()} ETB
                      </span>
                      <span className="text-[10px] text-white/80 uppercase tracking-widest font-semibold">
                        / {isAmharic ? "ሌሊት" : "night"}
                      </span>
                    </div>
                  </div>

                  {/* Quick specs at bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-3">
                      <span className="inline-flex items-center space-x-1 bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Users className="w-3.5 h-3.5 text-gold" />
                        <span>Max {room.maxGuests} Guests</span>
                      </span>
                      <span className="inline-flex items-center space-x-1 bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Bed className="w-3.5 h-3.5 text-gold" />
                        <span>{isAmharic ? room.bedsAm : room.beds}</span>
                      </span>
                      {room.sizeSqm && (
                        <span className="hidden sm:inline-flex items-center space-x-1 bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-full">
                          <Maximize2 className="w-3.5 h-3.5 text-gold" />
                          <span>{room.sizeSqm} m²</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Content & Details */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-serif text-2xl font-bold text-charcoal">
                        {isAmharic ? room.nameAm : room.name}
                      </h3>
                    </div>

                    <p className="text-charcoal/75 text-sm leading-relaxed">
                      {isAmharic ? room.descriptionAm : room.description}
                    </p>

                    {/* Amenities Badges */}
                    <div className="pt-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal/50 block mb-2">
                        {isAmharic ? "የክፍሉ አገልግሎቶች (ቅርንጫፍ ፪)" : "Room Features & Inclusions (Branch 2)"}
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-xs text-charcoal/80">
                        {(isAmharic ? room.amenitiesAm : room.amenities).slice(0, 6).map((amenity, idx) => (
                          <div key={idx} className="flex items-center space-x-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span className="truncate">{amenity}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Booking CTA Buttons */}
                  <div className="pt-4 border-t border-beige flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOpenBooking(room)}
                      className="flex-1 inline-flex items-center justify-center space-x-2 py-3 px-5 rounded-xl bg-burgundy hover:bg-burgundy-900 text-white font-bold text-sm shadow-sm transition active:scale-95"
                    >
                      <Calendar className="w-4 h-4 text-gold" />
                      <span>{isAmharic ? "ይህንን ክፍል ያስይዙ (Check-in Form)" : "Reserve This Room (Check-in Form)"}</span>
                    </button>

                    <a
                      href={`https://wa.me/${branchInfo.phoneClean}?text=${encodeURIComponent(
                        `Hello Etege Hotel 2 (Branch 2 - Dej Zewdu Aba koran), I would like to reserve the ${room.name} (${room.publishedPricePerNight} ETB/night).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm shadow-sm transition active:scale-95"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>{isAmharic ? "ዋትስአፕ" : "WhatsApp"}</span>
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Hotel Hospitality Features Banner */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 shadow-card border border-beige space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-burgundy">
              {isAmharic ? "የእቴጌ መስተንግዶ ማረጋገጫ" : "THE ETEGE STAY EXPERIENCE"}
            </span>
            <h2 className="font-serif text-3xl font-bold text-charcoal">
              {isAmharic ? "የማይረሳ የሆቴል ቆይታ በቅርንጫፍ ፪" : "Included with Every Stay at Branch 2"}
            </h2>
            <p className="text-charcoal/70 text-sm">
              {isAmharic
                ? "በእቴጌ ሆቴል ፪ (ደጅ ዘውዱ አባ ኮራን መ.) ሲያርፉ የሚያገኟቸው ልዩ አገልግሎቶች"
                : "Whether you are in Addis Ababa for business, family celebrations, or leisure, enjoy authentic comfort."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-ivory border border-beige/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-gold/20 text-gold-800 flex items-center justify-center">
                <Coffee className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-charcoal text-base">
                {isAmharic ? "ነፃ የጠዋት ቁርስና ቡና" : "Complimentary Breakfast"}
              </h4>
              <p className="text-charcoal/70 text-xs leading-relaxed">
                {isAmharic
                  ? "ትኩስ የሀበሻ ቡና በጀበና፣ ትኩስ ሻይና ልዩ ልዩ የጠዋት ምግቦች።"
                  : "Enjoy authentic Ethiopian buna roast, spiced tea, and morning favorites every morning."}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory border border-beige/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-burgundy/15 text-burgundy flex items-center justify-center">
                <Wifi className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-charcoal text-base">
                {isAmharic ? "ፈጣን የዋይፋይ ኢንተርኔት" : "High-Speed Wi-Fi"}
              </h4>
              <p className="text-charcoal/70 text-xs leading-relaxed">
                {isAmharic
                  ? "በሁሉም ክፍሎችና የመስተንግዶ ስፍራዎች ያልተገደበ ፈጣን ኢንተርኔት።"
                  : "Stay connected throughout all guestrooms, executive suites, and hotel courtyards."}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory border border-beige/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-charcoal text-base">
                {isAmharic ? "የ24 ሰዓት ጥበቃና መስተንግዶ" : "24/7 Security & Concierge"}
              </h4>
              <p className="text-charcoal/70 text-xs leading-relaxed">
                {isAmharic
                  ? "ሰላማዊ፣ ደህንነቱ የተጠበቀና በማንኛውም ሰዓት አቀባበል የሚያደርግ የፊት ለፊት አስተናጋጅ።"
                  : "Around-the-clock front desk assistance, secure premises, and dedicated luggage service."}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-ivory border border-beige/80 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-charcoal text-white flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="font-serif font-bold text-charcoal text-base">
                {isAmharic ? "የሠርግና ዝግጅት ማረፊያ" : "Event Group Stays"}
              </h4>
              <p className="text-charcoal/70 text-xs leading-relaxed">
                {isAmharic
                  ? "ለሠርግ ቤተሰቦችና ለክብር እንግዶች የሚሆን የተሟላ ክፍል ዝግጅት።"
                  : "Special group booking rates and bridal preparation suites for weddings and banquets."}
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Reservation Modal with Check-in / Check-out Forms */}
      <RoomBookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        room={activeRoom}
        allRooms={rooms}
      />

    </div>
  );
}
