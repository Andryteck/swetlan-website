"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import type { ServiceCategory, SpecialistItem } from "@/data/clinic";
import type { BookingFormValues } from "@/lib/schemas";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

interface ServicesResponse {
  categories: ServiceCategory[];
  totalCategories: number;
  totalProcedures: number;
}

interface SearchProcedureItem {
  id: string;
  name: string;
  duration?: string;
  price: number | null;
  priceLabel: string;
  badge?: string;
  categorySlug: string;
  categoryTitle: string;
  categoryImage: string;
}

interface SearchResponse {
  query: string;
  procedures: SearchProcedureItem[];
  categories: ServiceCategory[];
  specialists: SpecialistItem[];
}

interface BookingResponse {
  ok: boolean;
  requestId: string;
  message: string;
}

export function useServicesQuery() {
  return useQuery<ServicesResponse>({
    queryKey: ["services"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/services`);
      if (!res.ok) throw new Error("Не удалось загрузить каталог услуг");
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useSearchServicesQuery(query: string) {
  return useQuery<SearchResponse>({
    queryKey: ["search", query],
    queryFn: async () => {
      const params = new URLSearchParams({ q: query });
      const res = await fetch(`${API_BASE}/api/search?${params.toString()}`);
      if (!res.ok) throw new Error("Ошибка поиска");
      return res.json();
    },
    staleTime: 1000 * 60,
  });
}

export function useSpecialistsQuery() {
  return useQuery<{ specialists: SpecialistItem[]; total: number }>({
    queryKey: ["specialists"],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/specialists`);
      if (!res.ok) throw new Error("Не удалось загрузить список специалистов");
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
  });
}

export function useCreateBookingMutation() {
  return useMutation<BookingResponse, Error, BookingFormValues>({
    mutationFn: async (payload) => {
      const res = await fetch(`${API_BASE}/api/booking`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.message || "Ошибка отправки заявки");
      }
      return data;
    },
  });
}
