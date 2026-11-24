"use client";

import { useCallback, useSyncExternalStore } from "react";
import { readSavedHotels, toggleSavedHotel } from "./savedHotels";

const EMPTY_SAVED_HOTELS: number[] = [];
const listeners = new Set<() => void>();
let cachedSavedHotels: number[] | null = null;

function handleStorageChange() {
  cachedSavedHotels = readSavedHotels();
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0 && typeof window !== "undefined") {
    window.addEventListener("storage", handleStorageChange);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorageChange);
    }
  };
}

function getSnapshot(): number[] {
  if (cachedSavedHotels === null) {
    cachedSavedHotels = readSavedHotels();
  }
  return cachedSavedHotels;
}

function getServerSnapshot(): number[] {
  return EMPTY_SAVED_HOTELS;
}

export function useSavedHotels() {
  const savedHotelIds = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleHotel = useCallback((id: number) => {
    cachedSavedHotels = toggleSavedHotel(id);
    listeners.forEach((listener) => listener());
  }, []);

  return {
    savedHotelIds,
    toggleHotel,
  };
}
