import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AudienceLanding from "@/components/sections/AudienceLanding";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Book Outdoor Advertising for Advertisers | SEEABLE Hoardings",
  description:
    "Search and book OOH advertising inventory directly — compare hoardings by location, price, and reach, upload creative, and monitor your campaign from booking to completion.",
};

const audience = audiences.find((a) => a.id === "advertiser")!;

export default function AdvertisersPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <AudienceLanding audience={audience} />
      </main>
      <Footer />
    </>
  );
}
