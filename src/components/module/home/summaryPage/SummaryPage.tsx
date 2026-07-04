// 'use client';
// import {
//   Trash2Icon,
//   ArrowRightIcon,
//   ShieldCheckIcon,
//   BusIcon,
// } from 'lucide-react'
// import { motion } from 'framer-motion'
// const PRICE_PER_SEAT = 550
// interface BookingState {
//   selectedSeats?: string[]
//   total?: number
//   passenger?: {
//     name: string
//     phone: string
//     email: string
//   }
// }
// export function SummaryPage() {
// //   const location = useLocation()
// //   const navigate = useNavigate()
// //   const state = (location.state as BookingState) || {}
// //   const seats =
// //     state.selectedSeats && state.selectedSeats.length > 0
// //       ? state.selectedSeats
// //       : ['E1', 'G2']
// //   const fare = seats.length * PRICE_PER_SEAT
//   return (
//     <div className="w-full min-h-screen bg-gray-50 flex flex-col">
//       {/* <Header /> */}
//       <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
//         {/* Step indicator */}
//         <div className="flex items-center gap-3 mb-8 text-sm font-medium">
//           <span className="text-green-600">1. Cart</span>
//           <span className="w-10 h-px bg-gray-300" />
//           <span className="text-gray-400">2. Checkout</span>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* LEFT: booking item */}
//           <div className="lg:col-span-2">
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 y: 20,
//               }}
//               animate={{
//                 opacity: 1,
//                 y: 0,
//               }}
//               className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6"
//             >
//               <div className="flex flex-col sm:flex-row gap-5">
//                 {/* icon / image */}
//                 <div className="w-full sm:w-28 h-28 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
//                   <BusIcon className="w-12 h-12 text-green-500" />
//                 </div>

//                 <div className="flex-1">
//                   <div className="flex items-start justify-between gap-4">
//                     <div>
//                       <h3 className="text-lg font-bold text-gray-900">
//                         Greenline Paribahan
//                       </h3>
//                       <div className="flex flex-wrap gap-2 mt-2">
//                         <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
//                           Dhaka - Sylhet
//                         </span>
//                         <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
//                           Class: Economy
//                         </span>
//                         <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
//                           Seats: 
//                         </span>
//                       </div>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-lg font-bold text-gray-900">
//                         TK 
//                       </p>
//                       <p className="text-xs text-gray-500">
//                         TK {PRICE_PER_SEAT} each
//                       </p>
//                     </div>
//                   </div>

//                   <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
//                     <div className="flex items-center gap-2">
//                       <span className="text-sm text-gray-500">Seats</span>
//                       <span className="px-3 py-1.5 bg-gray-100 rounded-lg font-semibold text-gray-900">
                        
//                       </span>
//                     </div>
//                     <button
                     
//                       className="flex items-center gap-1.5 text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
//                     >
//                       <Trash2Icon className="w-4 h-4" />
//                       Remove
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </motion.div>
//           </div>

//           {/* RIGHT: order summary */}
//           <div className="lg:col-span-1">
//             <motion.div
//               initial={{
//                 opacity: 0,
//                 y: 20,
//               }}
//               animate={{
//                 opacity: 1,
//                 y: 0,
//               }}
//               transition={{
//                 delay: 0.1,
//               }}
//               className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24"
//             >
//               <h2 className="text-xl font-bold text-gray-900 mb-5">
//                 Order Summary
//               </h2>

//               <div className="space-y-3 pb-5 border-b border-dashed border-gray-200">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">
//                     Total Seats 
//                   </span>
//                   <span className="font-medium text-gray-900">
//                     Tk. 
//                   </span>
//                 </div>
//                 <div className="flex justify-between text-sm">
//                   <span className="text-gray-600">Service Charge</span>
//                   <span className="font-medium text-gray-900">
//                     Calculated at checkout
//                   </span>
//                 </div>
//               </div>

//               <div className="flex items-start justify-between py-5">
//                 <div>
//                   <p className="text-lg font-bold text-gray-900">Grand Total</p>
//                   <p className="text-xs text-gray-400">Including all charges</p>
//                 </div>
//                 <p className="text-2xl font-bold text-green-600">
//                   Tk. 
//                 </p>
//               </div>

//               <button
            
//                 className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3.5 rounded-xl font-semibold hover:bg-green-600 transition-colors"
//               >
//                 Proceed to Checkout
//                 <ArrowRightIcon className="w-5 h-5" />
//               </button>

//               <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
//                 <ShieldCheckIcon className="w-4 h-4 text-green-500" />
//                 Secure encrypted checkout
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </main>
      
//     </div>
//   )
// }


"use client";
import { useState } from "react";
import {
  Trash2Icon,
  ArrowRightIcon,
  ShieldCheckIcon,
  BusIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSeatBooking } from "@/app/providers/SeatBookingProvider";
import { createOrder } from "@/services/booking/create-booking";


const PRICE_PER_SEAT = 550;

export function SummaryPage() {
  const { booking, clearBooking } = useSeatBooking();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const seats = booking.selectedSeats;
  const fare = booking.total || seats.length * PRICE_PER_SEAT;

  const handleRemove = () => {
    clearBooking();
    router.push("/booking");
  };

  const handleCheckout = async () => {
    if (seats.length === 0) return;
    setLoading(true);
    setError("");
    try {
      const payload = {
        userId: booking.userId,
        busName: booking.busName,
        selectedSeats: booking.selectedSeats,
        total: fare,
        passenger: booking.passenger,
      };

      const res = await createOrder(payload);

      const gatewayUrl =
        res?.data?.GatewayPageURL ||
        res?.GatewayPageURL ||
        res?.data?.url ||
        res?.url;

      if (gatewayUrl) {
        window.location.href = gatewayUrl;
      } else {
        setError(res?.message || "Failed to start payment. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong while starting payment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-gray-50 flex flex-col">
      {/* <Header /> */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-8 text-sm font-medium">
          <span className="text-green-600">1. Cart</span>
          <span className="w-10 h-px bg-gray-300" />
          <span className="text-gray-400">2. Checkout</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: booking item */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-6"
            >
              <div className="flex flex-col sm:flex-row gap-5">
                {/* icon / image */}
                <div className="w-full sm:w-28 h-28 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <BusIcon className="w-12 h-12 text-green-500" />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {booking.busName || "Greenline Paribahan"}
                      </h3>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
                          Dhaka - Sylhet
                        </span>
                        <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
                          Class: Economy
                        </span>
                        <span className="bg-gray-100 text-gray-600 text-xs px-2.5 py-1 rounded">
                          Seats: {seats.length > 0 ? seats.join(", ") : "-"}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        TK {fare}
                      </p>
                      <p className="text-xs text-gray-500">
                        TK {PRICE_PER_SEAT} each
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">Seats</span>
                      <span className="px-3 py-1.5 bg-gray-100 rounded-lg font-semibold text-gray-900">
                        {seats.length > 0 ? seats.join(", ") : "-"}
                      </span>
                    </div>
                    <button
                      onClick={handleRemove}
                      className="flex items-center gap-1.5 text-red-500 hover:text-red-600 text-sm font-medium transition-colors"
                    >
                      <Trash2Icon className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: order summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.1,
              }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                Order Summary
              </h2>

              <div className="space-y-3 pb-5 border-b border-dashed border-gray-200">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">
                    Total Seats ({seats.length})
                  </span>
                  <span className="font-medium text-gray-900">
                    Tk. {fare}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Service Charge</span>
                  <span className="font-medium text-gray-900">
                    Calculated at checkout
                  </span>
                </div>
              </div>

              <div className="flex items-start justify-between py-5">
                <div>
                  <p className="text-lg font-bold text-gray-900">Grand Total</p>
                  <p className="text-xs text-gray-400">Including all charges</p>
                </div>
                <p className="text-2xl font-bold text-green-600">
                  Tk. {fare}
                </p>
              </div>

              {error && (
                <p className="text-sm text-red-500 mb-3">{error}</p>
              )}

              <button
                onClick={handleCheckout}
                disabled={loading || seats.length === 0}
                className="w-full flex items-center justify-center gap-2 bg-green-500 text-white py-3.5 rounded-xl font-semibold hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {loading ? "Redirecting..." : "Proceed to Checkout"}
                {!loading && <ArrowRightIcon className="w-5 h-5" />}
              </button>

              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
                <ShieldCheckIcon className="w-4 h-4 text-green-500" />
                Secure encrypted checkout
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}