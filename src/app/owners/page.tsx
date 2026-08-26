import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AudienceLanding from "@/components/sections/AudienceLanding";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "List Your Hoarding or Digital Screen | SEEABLE Hoardings",
  description:
    "List your billboards or digital hoardings, manage pricing and availability, and reach advertisers directly — reducing vacant inventory and manual negotiation.",
};

const audience = audiences.find((a) => a.id === "owner")!;

export default function OwnersPage() {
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
