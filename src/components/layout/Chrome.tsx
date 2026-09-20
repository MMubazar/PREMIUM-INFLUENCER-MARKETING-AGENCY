"use client";

import { useCallback, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { PageTransition } from "@/components/layout/PageTransition";
import { Loader } from "@/components/layout/Loader";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { ThemeSwitcher } from "@/components/demo/ThemeSwitcher";

export function Chrome({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  /** Tells the hero's page-load choreography that the stage is clear. */
  const done = useCallback(() => {
    setLoading(false);
    try { sessionStorage.setItem("hs-visited", "1"); } catch {}
    (window as unknown as { __hsReady?: boolean }).__hsReady = true;
    window.dispatchEvent(new Event("hs:ready"));
  }, []);

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <ThemeSwitcher />
      {loading && <Loader onDone={done} />}
      <Navbar />
      <PageTransition>
        <main id="main">{children}</main>
        <Footer />
      </PageTransition>
    </>
  );
}
