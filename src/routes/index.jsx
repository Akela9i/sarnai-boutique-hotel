import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/hotel/Hero";
import RoomsPreview from "@/components/hotel/RoomsPreview";
import AboutSection from "@/components/hotel/AboutSection";
import AmenitiesSection from "@/components/hotel/AmenitiesSection";
import GallerySection from "@/components/hotel/GallerySection";
import ReviewsSection from "@/components/hotel/ReviewsSection";
import ContactSection from "@/components/hotel/ContactSection";
import ReserveBand from "@/components/hotel/ReserveBand";
import { listRooms } from "@/lib/server-fns";

export const Route = createFileRoute("/")({
  loader: () => listRooms(),
  head: () => ({
    meta: [
      { title: "Сарнай Бутик Отель — Улаанбаатарын төв" },
      {
        name: "description",
        content:
          "Сүхбаатарын талбайгаас таван минутын алхалт. 24 өрөөтэй бутик буудал: дулаан гэрэл, чимээгүй өрөө, дээврийн бар.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const rooms = Route.useLoaderData();
  return (
    <>
      <Hero />
      <RoomsPreview rooms={rooms} />
      <AboutSection />
      <AmenitiesSection />
      <GallerySection />
      <ReviewsSection />
      <ReserveBand />
      <ContactSection />
    </>
  );
}