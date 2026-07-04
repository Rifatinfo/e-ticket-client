"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { BookingState, PassengerInfo } from "@/types/booking";

interface SeatBookingContextType {
  booking: BookingState;

  setSeats: (seats: string[]) => void;

  setPassenger: (passenger: PassengerInfo) => void;

  setBusName: (busName: string) => void;

  clearBooking: () => void;
}

const SeatBookingContext = createContext<
  SeatBookingContextType | undefined
>(undefined);

const initialState: BookingState = {
  userId: 1,
  busName: "Greenline Paribahan",
  selectedSeats: [],
  total: 0,
  passenger: {
    name: "",
    phone: "",
    email: "",
    address: "",
  },
};

export function SeatBookingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [booking, setBooking] = useState<BookingState>(initialState);

  useEffect(() => {
    const stored = localStorage.getItem("booking");

    if (stored) {
      setBooking(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (booking.selectedSeats.length === 0) {
      localStorage.removeItem("booking");
      return;
    }

    localStorage.setItem("booking", JSON.stringify(booking));
  }, [booking]);

  const setSeats = (seats: string[]) => {
    setBooking((prev) => ({
      ...prev,
      selectedSeats: seats,
      total: seats.length * 550,
    }));
  };

  const setPassenger = (passenger: PassengerInfo) => {
    setBooking((prev) => ({
      ...prev,
      passenger,
    }));
  };

  const setBusName = (busName: string) => {
    setBooking((prev) => ({
      ...prev,
      busName,
    }));
  };

  const clearBooking = () => {
    localStorage.removeItem("booking");
    setBooking(initialState);
  };

  return (
    <SeatBookingContext.Provider
      value={{
        booking,
        setSeats,
        setPassenger,
        setBusName,
        clearBooking,
      }}
    >
      {children}
    </SeatBookingContext.Provider>
  );
}

export const useSeatBooking = () => {
  const context = useContext(SeatBookingContext);

  if (!context) {
    throw new Error(
      "useSeatBooking must be used inside SeatBookingProvider"
    );
  }

  return context;
};