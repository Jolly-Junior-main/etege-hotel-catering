"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Room } from "@/types";
import { RoomBookingModal } from "@/components/forms/RoomBookingModal";
import { 
  Bed, 
  Users, 
  ArrowRight, 
  Calendar, 
  Check, 
  Sparkles, 
  Phone, 
  MapPin, 
  Coffee, 
  Wifi, 
  ShieldCheck 
} from "lucide-react";

interface FeaturedRoomsSectionProps {
  rooms: Room[];
}

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.73C7 10.97 7.9 12.16 8.03 12.33C8.15 12.5 9.8 15.05 12.33 16.14C12.93 16.4 13.4 16.56 13.76 16.67C14.37 16.87 14.92 16.84 15.36 16.77C15.85 16.7 16.86 16.16 17.07 15.57C17.28 14.98 17.28 14.47 17.22 14.37C17.15 14.27 17 14.21 16.76 14.09C16.51 13.97 15.29 13.37 15.06 13.29C14.83 13.2 14.67 13.16 14.51 13.41C14.34 13.65 13.86 14.21 13.72 14.37C13.57 14.54 13.43 14.56 13.18 14.44C12.94 14.31 12.15 14.06 11.22 13.23C10.5 12.58 10.01 11.78 9.87 11.53C9.72 11.29 9.85 11.15 9.98 11.03C10.09 10.92 10.23 10.74 10.35 10.59C10.47 10.45 10.51 10.35 10.59 10.18C10.68 10.02 10.63 9.87 10.57 9.75C10.51 9.63 10.03 8.44 9.83 7.95C9.63 7.47 9.43 7.54 9.27 7.53C9.13 7.52 8.96 7.33 8.53 7.33Z" />
    </svg>
  );
}

export function FeaturedRoomsSection({ rooms }: FeaturedRoomsSectionProps) {
  const { isAmharic } = useLanguage();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const displayRooms = rooms.slice(0, 3);

  const handleBookRoom = (room: Room) => {
    setSelectedRoom(room);
    setModalOpen(true);
  };

  return (
    <section className="py-20 sm:py-24 bg-white border-t border-beige/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-burgundy flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
              <span>{isAmharic ? "የእቴጌ ሆቴል ማረፊያ ክፍሎች • ቅርንጫፍ ፪ (ደጃዝማች ዘውዱ አባኮራን)" : "HOTEL ROOM ACCOMMODATIONS • BRANCH 2 (DEJ. ZEWDU ABA KORAN)"}</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight">
              {isAmharic ? "ምቹ የእረፍት እና የመኝታ ክፍሎች" : "Rooms & Suites for Restful Stays"}
            </h2>
            <p className="text-charcoal/75 text-sm sm:text-base leading-relaxed">
              {isAmharic
                ? "በአዲስ አበባ እምብርት ውስጥ ለሚገኙ እንግዶች፣ ለሠርግ ጥንዶችና ቤተሰቦች የተዘጋጁ ውብ ክፍሎች፣ ነፃ የጠዋት ቁርስና ፈጣን ዋይፋይ።"
                : "Whether visiting for grand celebrations, business summits, or a peaceful getaway, unwind in our boutique rooms with orthopedic bedding and 24/7 care."}
            </p>
          </div>

          <div className="flex-shrink-0">
            <Link
              href="/rooms"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-ivory hover:bg-beige/60 text-charcoal font-semibold text-xs sm:text-sm border border-beige shadow-xs transition group"
            >
              <span>{isAmharic ? "ሁሉንም ክፍሎች ይመልከቱ" : "View All Rooms & Rates"}</span>
              <ArrowRight className="w-4 h-4 text-burgundy group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Featured Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayRooms.map((room) => (
            <div
              key={room.id}
              className="group bg-ivory rounded-3xl overflow-hidden shadow-card border border-beige/80 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Cover Image */}
              <div className="relative h-60 w-full overflow-hidden bg-charcoal/10">
                <Image
                  src={room.coverImage}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                
                {/* Category Pill */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-burgundy font-bold text-xs uppercase tracking-wider shadow-sm">
                    {room.category}
                  </span>
                </div>

                {/* Nightly Rate */}
                <div className="absolute bottom-4 right-4">
                  <div className="px-3.5 py-1.5 rounded-2xl bg-burgundy/95 backdrop-blur-md text-white shadow-md border border-gold/40 text-right">
                    <span className="font-serif text-lg font-bold block leading-none">
                      {room.publishedPricePerNight?.toLocaleString()} ETB
                    </span>
                    <span className="text-[10px] text-white/80 uppercase tracking-widest font-semibold">
                      / {isAmharic ? "ሌሊት" : "night"}
                    </span>
                  </div>
                </div>

                {/* Bed & Guest Specs */}
                <div className="absolute bottom-4 left-4 text-white text-xs flex items-center space-x-2">
                  <span className="bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Users className="w-3 h-3 text-gold" />
                    <span>Max {room.maxGuests}</span>
                  </span>
                  <span className="bg-charcoal/60 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <Bed className="w-3 h-3 text-gold" />
                    <span>{isAmharic ? room.bedsAm : room.beds}</span>
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-bold text-charcoal group-hover:text-burgundy transition">
                    {isAmharic ? room.nameAm : room.name}
                  </h3>
                  <p className="text-charcoal/70 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {isAmharic ? room.shortDescriptionAm : room.shortDescription}
                  </p>
                </div>

                {/* Features Mini Checklist */}
                <div className="space-y-1.5 pt-2 border-t border-beige/60 text-xs text-charcoal/75">
                  <div className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{isAmharic ? "ነፃ የጠዋት ቁርስና ባህላዊ ቡና" : "Complimentary Buna Breakfast"}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                    <span>{isAmharic ? "ፈጣን የዋይፋይ ኢንተርኔት" : "High-Speed Wi-Fi & Hot Shower"}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleBookRoom(room)}
                    className="flex-1 inline-flex items-center justify-center space-x-1.5 py-2.5 px-3 rounded-xl bg-burgundy hover:bg-burgundy-900 text-white font-bold text-xs transition shadow-xs active:scale-95"
                  >
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    <span>{isAmharic ? "ክፍል ያስይዙ" : "Reserve Now"}</span>
                  </button>
                  <Link
                    href="/rooms"
                    className="p-2.5 rounded-xl bg-white border border-beige hover:bg-beige/40 text-charcoal transition"
                    title="View Details"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Group & Wedding Guest Accommodation Callout */}
        <div className="mt-12 bg-gradient-to-r from-charcoal via-burgundy-950 to-charcoal rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-elevated border border-gold/40">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] font-bold uppercase tracking-widest text-gold block">
              {isAmharic ? "የሠርግ እና የቡድን እንግዶች ማረፊያ" : "WEDDINGS & DELEGATION GROUP STAYS"}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              {isAmharic ? "የክፍል ቅናሽ ለሠርግና ዝግጅት እንግዶች" : "Special Group Rates for Event Attendees"}
            </h3>
            <p className="text-white/80 text-xs sm:text-sm max-w-xl">
              {isAmharic
                ? "ሠርግዎን በእቴጌ ኬተሪንግ ሲያካሂዱ ለቤተሰብና ለእንግዶች የሚሆኑ ምቹ ክፍሎችን በቅርንጫፍ ፪ (ደጃዝማች ዘውዱ አባኮራን ጎዳና) በልዩ ቅናሽ ዋጋ ያስይዙ።"
                : "Hosting a wedding banquet or corporate summit with Etege? Book rooms block-wise for your bridal party and visiting VIPs exclusively at our Branch 2 (Dej Zewdu Aba koran St) with customized perks."}
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/rooms"
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full bg-gold hover:bg-gold-400 text-charcoal font-bold text-xs sm:text-sm shadow-md transition transform active:scale-95 whitespace-nowrap"
            >
              <span>{isAmharic ? "የክፍሎች ዝርዝር" : "Explore All Rooms"}</span>
              <ArrowRight className="w-4 h-4 text-charcoal" />
            </Link>
            <a
              href="tel:+251911966755"
              className="inline-flex items-center space-x-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white font-medium text-xs sm:text-sm transition whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>+251 911 96 67 55</span>
            </a>
          </div>
        </div>

      </div>

      <RoomBookingModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        room={selectedRoom}
        allRooms={rooms}
      />
    </section>
  );
}
