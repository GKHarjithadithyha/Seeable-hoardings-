import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AudienceLanding from "@/components/sections/AudienceLanding";
import { audiences } from "@/lib/audiences";

export const metadata: Metadata = {
  title: "Manage OOH Campaigns for Clients | SEEABLE Hoardings",
  description:
    "Manage OOH campaigns for multiple clients and locations from one dashboard — compare inventory across owners, build media plans, and generate consolidated client reports.",
};

const audience = audiences.find((a) => a.id === "agency")!;

export default function AgenciesPage() {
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
