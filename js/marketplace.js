
/* MALAWI CONNECT - MARKETPLACE MODULE */

async function getMarketplaceProducts() {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Marketplace error:", error.message);
    return [];
  }

  return data;
}

async function addMarketplaceProduct(product) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please log in before selling."
    };
  }

  const { data, error } = await supabaseClient
    .from("products")
    .insert({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      image_url: product.image_url || null,
      seller_id: user.id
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
    message: "Product listed successfully!"
  };
}

async function searchMarketplaceProducts(keyword) {
  const { data, error } = await supabaseClient
    .from("products")
    .select("*")
    .ilike("title", `%${keyword}%`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error.message);
    return [];
  }

  return data;
}
