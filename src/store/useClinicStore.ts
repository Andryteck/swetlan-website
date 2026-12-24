"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface BookingContext {
  serviceName?: string;
  specialistName?: string;
  price?: string;
  source?: string;
}

interface ClinicStore {
  isBookingOpen: boolean;
  bookingContext: BookingContext;
  isSearchOpen: boolean;
  isMobileMenuOpen: boolean;
  activeBranch: string;
  cookieAccepted: boolean;
  openBooking: (context?: BookingContext) => void;
  closeBooking: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  setActiveBranch: (branch: string) => void;
  acceptCookies: () => void;
}

export const useClinicStore = create<ClinicStore>()(
  persist(
    (set) => ({
      isBookingOpen: false,
      bookingContext: {},
      isSearchOpen: false,
      isMobileMenuOpen: false,
      activeBranch: "ocean",
      cookieAccepted: false,
      openBooking: (context = {}) =>
        set({
          isBookingOpen: true,
          isSearchOpen: false,
          isMobileMenuOpen: false,
          bookingContext: context,
        }),
      closeBooking: () => set({ isBookingOpen: false }),
      openSearch: () => set({ isSearchOpen: true, isMobileMenuOpen: false }),
      closeSearch: () => set({ isSearchOpen: false }),
      toggleSearch: () =>
        set((state) => ({
          isSearchOpen: !state.isSearchOpen,
          isMobileMenuOpen: false,
        })),
      setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
      setActiveBranch: (branch) => set({ activeBranch: branch }),
      acceptCookies: () => set({ cookieAccepted: true }),
    }),
    {
      name: "swetlan-clinic-ui",
      partialize: (state) => ({
        cookieAccepted: state.cookieAccepted,
        activeBranch: state.activeBranch,
      }),
    }
  )
);
