"use client";

import { useState, ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ProModal } from "./ProModal";

export function PageShell({
  children,
}: {
  children: (openPro: () => void) => ReactNode;
}) {
  const [proOpen, setProOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar onOpenPro={() => setProOpen(true)} />
      <main className="flex-1">{children(() => setProOpen(true))}</main>
      <Footer />
      <ProModal open={proOpen} onClose={() => setProOpen(false)} />
    </div>
  );
}
