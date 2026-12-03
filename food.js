/* MALAWI CONNECT - FOOD ORDERING MODULE */

async function getFoodItems() {
  const { data, error } = await supabaseClient
    .from("food_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Food error:", error.message);
    return [];
  }

  return data;
}

async function placeFoodOrder(itemId, quantity, deliveryAddress) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please log in first."
    };
  }

  const { data, error } = await supabaseClient
    .from("food_orders")
    .insert({
      food_item_id: itemId,
      quantity: quantity,
      delivery_address: deliveryAddress,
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
    message: "Food order submitted successfully!"
  };
}
