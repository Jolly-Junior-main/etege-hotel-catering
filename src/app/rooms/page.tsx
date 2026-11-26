import { Metadata } from "next";
import { getRooms } from "@/lib/storage/store";
import { RoomsClient } from "@/components/rooms/RoomsClient";

export const metadata: Metadata = {
  title: "Rooms & Suites | Etege Hotel Addis Ababa",
  description: "Boutique hotel rooms, deluxe king suites, and peaceful accommodations in Addis Ababa with authentic Ethiopian hospitality, high-speed Wi-Fi, and complimentary breakfast.",
  openGraph: {
    title: "Rooms & Suites — Etege Hotel Addis Ababa",
    description: "Book boutique hotel rooms and executive suites at Etege Hotel in Addis Ababa. Experience restful stays with 24/7 service.",
    images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80"],
  },
};

export default async function RoomsPage() {
  const rooms = await getRooms();
  return <RoomsClient rooms={rooms} />;
}
