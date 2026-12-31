import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { PointerDots } from "../ui/PointerDots";

/** Shared page shell: skip link, header, main landmark and footer. */
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <PointerDots />
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
