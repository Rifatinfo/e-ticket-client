// "use client";
// import { useState, Fragment } from "react";
// import { ArmchairIcon, CircleDotIcon } from "lucide-react";
// import { motion } from "framer-motion";
// import { useRouter } from "next/navigation";

// const PRICE_PER_SEAT = 550;
// const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
// const columns = [1, 2, 3, 4];
// const bookedSeats: string[] = [];

// export function SeatBookingSection() {
//   const [selectedSeats, setSelectedSeats] = useState<string[]>([
//     "D3",
//     "E1",
//     "G2",
//   ]);
//   const [coupon, setCoupon] = useState("");
//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     email: "",
//   });
//   const navigate = useRouter();

//   const toggleSeat = (seat: string) => {
//     if (bookedSeats.includes(seat)) return;
//     setSelectedSeats((prev) =>
//       prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat],
//     );
//   };

//   const total = selectedSeats.length * PRICE_PER_SEAT;

//   const getSeatClasses = (seat: string) => {
//     if (bookedSeats.includes(seat))
//       return "bg-gray-300 text-gray-400 cursor-not-allowed";
//     if (selectedSeats.includes(seat))
//       return "bg-green-500 text-white cursor-pointer hover:bg-green-600";
//     return "bg-gray-100 text-gray-400 cursor-pointer hover:bg-green-50";
//   };

//   const handleNext = () => {
//     if (selectedSeats.length === 0) return;
//     // navigate.push('/summary')
//   };

//   return (
//     <section className="w-full">
//       <div className="max-w-7xl mx-auto my-10">
//         <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
//           {/* LEFT: seat map */}
//           <div className="flex-1 lg:pr-10">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               Select Your Seat
//             </h2>

//             <div className="flex items-center justify-between pb-4 mb-6 border-b border-dashed border-gray-300">
//               <div className="flex items-center gap-2 text-gray-400">
//                 <ArmchairIcon className="w-5 h-5" />
//                 <span className="text-sm">Available</span>
//               </div>
//               <div className="flex items-center gap-2 text-green-600">
//                 <ArmchairIcon className="w-5 h-5" fill="currentColor" />
//                 <span className="text-sm font-medium">Selected</span>
//               </div>
//             </div>

//             {/* steering wheel */}
//             <div className="flex justify-end mb-6 md:mr-6">
//               <div className="w-20 h-14 bg-gray-100 rounded-lg flex items-center justify-center">
//                 <CircleDotIcon className="w-6 h-6 text-gray-500" />
//               </div>
//             </div>

//             {/* grid */}
//             <div
//               className="grid gap-y-6"
//               style={{
//                 gridTemplateColumns: "30px 110px 110px 60px 110px 110px",
//                 columnGap: "16px",
//               }}
//             >
//               {rows.map((row) => (
//                 <Fragment key={row}>
//                   {/* Row label */}
//                   <div className="flex items-center justify-center text-sm font-medium text-gray-500">
//                     {row}
//                   </div>

//                   {columns.map((col) => {
//                     const seatId = `${row}${col}`;

//                     return (
//                       <Fragment key={seatId}>
//                         <motion.button
//                           whileHover={
//                             !bookedSeats.includes(seatId) ? { scale: 1.04 } : {}
//                           }
//                           whileTap={
//                             !bookedSeats.includes(seatId) ? { scale: 0.96 } : {}
//                           }
//                           onClick={() => toggleSeat(seatId)}
//                           disabled={bookedSeats.includes(seatId)}
//                           className={`w-[90px] h-[56px] rounded-xl text-sm font-medium transition-colors ${getSeatClasses(
//                             seatId,
//                           )}`}
//                         >
//                           {seatId}
//                         </motion.button>

//                         {/* Aisle */}
//                         {col === 2 && <div />}
//                       </Fragment>
//                     );
//                   })}
//                 </Fragment>
//               ))}
//             </div>
//           </div>

//           {/* vertical dashed divider */}
//           <div className="hidden lg:flex justify-center">
//             <span className="block w-px border-l border-dashed border-gray-300 h-full" />
//           </div>

//           {/* RIGHT: summary + form */}
//           <div className="flex-1 lg:pl-10">
//             <h2 className="text-2xl font-bold text-gray-900 mb-4">
//               Select Your Seat
//             </h2>
//             <div className="pb-4 mb-6 border-b border-dashed border-gray-300" />

//             {/* summary box */}
//             <div className="bg-gray-50 rounded-2xl p-5 mb-6">
//               <div className="flex items-center justify-between text-sm font-semibold text-gray-900 mb-3">
//                 <span className="flex items-center gap-2">
//                   Seat
//                   <span className="w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
//                     {selectedSeats.length}
//                   </span>
//                 </span>
//                 <span>Class</span>
//                 <span>Price</span>
//               </div>

//               <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
//                 {selectedSeats.length === 0 ? (
//                   <p className="text-sm text-gray-400 text-center py-2">
//                     No seats selected
//                   </p>
//                 ) : (
//                   selectedSeats.map((seat) => (
//                     <div
//                       key={seat}
//                       className="flex items-center justify-between text-sm text-gray-600"
//                     >
//                       <span>{seat}</span>
//                       <span>Economy</span>
//                       <span>{PRICE_PER_SEAT}</span>
//                     </div>
//                   ))
//                 )}
//               </div>

//               <div className="flex items-center justify-between text-sm font-semibold text-gray-900 py-3 border-t border-gray-200">
//                 <span>Total Price</span>
//                 <span>BDT {total}</span>
//               </div>

//               <div className="flex gap-2 my-3">
//                 <input
//                   type="text"
//                   value={coupon}
//                   onChange={(e) => setCoupon(e.target.value)}
//                   placeholder="Have any coupon?"
//                   className="flex-1 px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
//                 />
//                 <button className="bg-green-500 text-white px-5 rounded-lg font-medium hover:bg-green-600 transition-colors">
//                   Apply
//                 </button>
//               </div>

//               <div className="flex items-center justify-between text-sm font-semibold text-gray-900 pt-3 border-t border-gray-200">
//                 <span>Grand Total</span>
//                 <span>BDT {total}</span>
//               </div>
//             </div>

//             {/* passenger form */}
//             <div className="space-y-4">
//               <div>
//                 <label className="block text-sm font-semibold text-gray-900 mb-2">
//                   Passenger Name*
//                 </label>
//                 <input
//                   type="text"
//                   value={form.name}
//                   onChange={(e) => setForm({ ...form, name: e.target.value })}
//                   placeholder="Enter your name"
//                   className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-900 mb-2">
//                   Phone Number*
//                 </label>
//                 <input
//                   type="tel"
//                   value={form.phone}
//                   onChange={(e) => setForm({ ...form, phone: e.target.value })}
//                   placeholder="Enter your phone number"
//                   className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-semibold text-gray-900 mb-2">
//                   Email ID (optional)
//                 </label>
//                 <input
//                   type="email"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                   placeholder="Enter your email id"
//                   className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
//                 />
//               </div>

//               <button
//                 onClick={handleNext}
//                 disabled={selectedSeats.length === 0}
//                 className="w-full bg-green-500 text-white py-3.5 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
//               >
//                 Next
//               </button>

//   <div className="flex items-center justify-center gap-8 pt-1">
//     <a
//       href="#"
//       className="text-sm text-gray-600 underline hover:text-green-600"
//     >
//       Terms and Conditions
//     </a>

//     <a
//       href="#"
//       className="text-sm text-gray-600 underline hover:text-green-600"
//     >
//       Cancellation Policy
//     </a>
//   </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import { useEffect, useState, Fragment } from "react";
import { ArmchairIcon, CircleDotIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useSeatBooking } from "@/app/providers/SeatBookingProvider";


const PRICE_PER_SEAT = 550;
const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
const columns = [1, 2, 3, 4];
const bookedSeats: string[] = [];

export function SeatBookingSection() {
  const { booking, setSeats, setPassenger } = useSeatBooking();
  const [coupon, setCoupon] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const navigate = useRouter();


 const toggleSeat = (seat: string) => {
  if (bookedSeats.includes(seat)) return;
  const updated = booking.selectedSeats.includes(seat)
    ? booking.selectedSeats.filter((s) => s !== seat)   // seat already selected → remove it
    : [...booking.selectedSeats, seat];                  // seat not selected → add it
  setSeats(updated);
};

  const total = booking.total;

  const getSeatClasses = (seat: string) => {
    if (bookedSeats.includes(seat))
      return "bg-gray-300 text-gray-400 cursor-not-allowed";
    if (booking.selectedSeats.includes(seat))
      return "bg-green-500 text-white cursor-pointer hover:bg-green-600";
    return "bg-gray-100 text-gray-400 cursor-pointer hover:bg-green-50";
  };

  const handleNext = () => {
    if (booking.selectedSeats.length === 0) return;
    if (!form.name.trim() || !form.phone.trim()) return;

    setPassenger({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: "",
    });

    navigate.push("/summary");
  };

  return (
    <section className="w-full">
      <div className="max-w-7xl mx-auto my-10">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0">
          {/* LEFT: seat map */}
          <div className="flex-1 lg:pr-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Your Seat
            </h2>

            <div className="flex items-center justify-between pb-4 mb-6 border-b border-dashed border-gray-300">
              <div className="flex items-center gap-2 text-gray-400">
                <ArmchairIcon className="w-5 h-5" />
                <span className="text-sm">Available</span>
              </div>
              <div className="flex items-center gap-2 text-green-600">
                <ArmchairIcon className="w-5 h-5" fill="currentColor" />
                <span className="text-sm font-medium">Selected</span>
              </div>
            </div>

            {/* steering wheel */}
            <div className="flex justify-end mb-6 md:mr-6">
              <div className="w-20 h-14 bg-gray-100 rounded-lg flex items-center justify-center">
                <CircleDotIcon className="w-6 h-6 text-gray-500" />
              </div>
            </div>

            {/* grid */}
            <div
              className="grid gap-y-6"
              style={{
                gridTemplateColumns: "30px 110px 110px 60px 110px 110px",
                columnGap: "16px",
              }}
            >
              {rows.map((row) => (
                <Fragment key={row}>
                  {/* Row label */}
                  <div className="flex items-center justify-center text-sm font-medium text-gray-500">
                    {row}
                  </div>

                  {columns.map((col) => {
                    const seatId = `${row}${col}`;

                    return (
                      <Fragment key={seatId}>
                        <motion.button
                          whileHover={
                            !bookedSeats.includes(seatId) ? { scale: 1.04 } : {}
                          }
                          whileTap={
                            !bookedSeats.includes(seatId) ? { scale: 0.96 } : {}
                          }
                          onClick={() => toggleSeat(seatId)}
                          disabled={bookedSeats.includes(seatId)}
                          className={`w-[90px] h-[56px] rounded-xl text-sm font-medium transition-colors ${getSeatClasses(
                            seatId,
                          )}`}
                        >
                          {seatId}
                        </motion.button>

                        {/* Aisle */}
                        {col === 2 && <div />}
                      </Fragment>
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>

          {/* vertical dashed divider */}
          <div className="hidden lg:flex justify-center">
            <span className="block w-px border-l border-dashed border-gray-300 h-full" />
          </div>

          {/* RIGHT: summary + form */}
          <div className="flex-1 lg:pl-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Select Your Seat
            </h2>
            <div className="pb-4 mb-6 border-b border-dashed border-gray-300" />

            {/* summary box */}
            <div className="bg-gray-50 rounded-2xl p-5 mb-6">
              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 mb-3">
                <span className="flex items-center gap-2">
                  Seat
                  <span className="w-5 h-5 bg-green-500 text-white text-xs rounded-full flex items-center justify-center">
                    {booking.selectedSeats.length}
                  </span>
                </span>
                <span>Class</span>
                <span>Price</span>
              </div>

              <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
                {booking.selectedSeats.length === 0 ? (
                  <p className="text-sm text-gray-400 text-center py-2">
                    No seats selected
                  </p>
                ) : (
                  booking.selectedSeats.map((seat : any) => (
                    <div
                      key={seat}
                      className="flex items-center justify-between text-sm text-gray-600"
                    >
                      <span>{seat}</span>
                      <span>Economy</span>
                      <span>{PRICE_PER_SEAT}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 py-3 border-t border-gray-200">
                <span>Total Price</span>
                <span>BDT {total}</span>
              </div>

              <div className="flex gap-2 my-3">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Have any coupon?"
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                />
                <button className="bg-green-500 text-white px-5 rounded-lg font-medium hover:bg-green-600 transition-colors">
                  Apply
                </button>
              </div>

              <div className="flex items-center justify-between text-sm font-semibold text-gray-900 pt-3 border-t border-gray-200">
                <span>Grand Total</span>
                <span>BDT {total}</span>
              </div>
            </div>

            {/* passenger form */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Passenger Name*
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Phone Number*
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Email ID (optional)
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Enter your email id"
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <button
                onClick={handleNext}
                disabled={
                  booking.selectedSeats.length === 0 ||
                  !form.name.trim() ||
                  !form.phone.trim()
                }
                className="w-full bg-green-500 text-white py-3.5 rounded-lg font-semibold hover:bg-green-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                Next
              </button>

              <div className="flex items-center justify-center gap-8 pt-1">
                <a
                  href="#"
                  className="text-sm text-gray-600 underline hover:text-green-600"
                >
                  Terms and Conditions
                </a>

                <a
                  href="#"
                  className="text-sm text-gray-600 underline hover:text-green-600"
                >
                  Cancellation Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
