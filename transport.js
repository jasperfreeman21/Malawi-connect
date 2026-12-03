/* MALAWI CONNECT - TRANSPORT MODULE */

async function getTransportServices() {
  const { data, error } = await supabaseClient
    .from("transport_services")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Transport error:", error.message);
    return [];
  }

  return data;
}

async function bookTransport(serviceId, pickup, destination) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please log in first."
    };
  }

  const { data, error } = await supabaseClient
    .from("transport_bookings")
    .insert({
      service_id: serviceId,
      pickup_location: pickup,
      destination: destination,
      user_id: user.id,
      status: "pending"
    })
    .select()
    .single();

  if (error) {
    return {
      success: false,
      message: error.message
    };
  }

  return {
    success: true,
    data: data,
    message: "Transport booking submitted!"
  };
}
