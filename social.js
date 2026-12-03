
/* MALAWI CONNECT - SOCIAL MEDIA */

async function getSocialPosts() {
  const { data, error } = await supabaseClient
    .from("posts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error.message);
    return [];
  }

  return data;
}

async function createSocialPost(content) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please log in first."
    };
  }

  const { data, error } = await supabaseClient
    .from("posts")
    .insert({
      content: content,
      user_id: user.id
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
    message: "Post published successfully!"
  };
}

async function likeSocialPost(postId) {
  const user = await getCurrentUser();

  if (!user) {
    return { success: false, message: "Please log in first." };
  }

  const { error } = await supabaseClient
    .from("post_likes")
    .insert({
      post_id: postId,
      user_id: user.id
    });

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Post liked!" };
}

async function addSocialComment(postId, content) {
  const user = await getCurrentUser();

  if (!user) {
    return { success: false, message: "Please log in first." };
  }

  const { error } = await supabaseClient
    .from("comments")
    .insert({
      post_id: postId,
      user_id: user.id,
      content: content
    });

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Comment added!" };
}
