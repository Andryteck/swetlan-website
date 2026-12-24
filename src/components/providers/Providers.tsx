"use client";

import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { BookingModal } from "@/components/overlays/BookingModal";
import { SearchOverlay } from "@/components/overlays/SearchOverlay";
import { FloatingCallbackButton } from "@/components/overlays/FloatingCallbackButton";
import { CookieBanner } from "@/components/overlays/CookieBanner";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <SearchOverlay />
      <BookingModal />
      <FloatingCallbackButton />
      <CookieBanner />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            borderRadius: "0px",
            border: "1px solid #D5E0D4",
            background: "#FFFFFF",
            color: "#1A1A1A",
            fontFamily: "var(--font-jost), sans-serif",
            boxShadow: "0 8px 28px rgba(0, 0, 0, 0.08)",
          },
        }}
      />
    </QueryClientProvider>
  );
}
