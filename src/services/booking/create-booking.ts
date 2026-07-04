"use server";

import { serverFetch } from "@/lib/server-fetch";
import { BookingState } from "@/types/booking";

type CreateOrderPayload = Pick<
  BookingState,
  "busName" | "selectedSeats" | "passenger"
>;

export const createOrder = async (payload: CreateOrderPayload) => {
  try {
    const bookingPayload = {
      busName: payload.busName,
      seats: payload.selectedSeats,
      name: payload.passenger.name,
      phone: payload.passenger.phone,
      email: payload.passenger.email,
      address: payload.passenger.address,
    };

    const res = await serverFetch.post("/api/v1/booking/create-booking", {
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingPayload),
    });

    const data = await res.json();

    return data;
  } catch (err) {
    console.error(err);
    throw err;
  }
};
