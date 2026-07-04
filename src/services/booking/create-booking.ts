export const createOrder = async (payload: any) => {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/v1/booking/create-booking`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      }
    );

    // return await res.json();
    const data = await res.json();

    console.log("Booking Dataaaaa" , data);
    return data;
  } catch (err: any) {
    console.error(err);
    throw err;
  }
};

