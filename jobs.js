/* MALAWI CONNECT - JOBS MODULE */

async function getJobs() {
  const { data, error } = await supabaseClient
    .from("jobs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Jobs error:", error.message);
    return [];
  }

  return data;
}

async function publishJob(job) {
  const user = await getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please log in first."
    };
  }

  const { data, error } = await supabaseClient
    .from("jobs")
    .insert({
      title: job.title,
      company: job.company,
      location: job.location,
      description: job.description,
      salary: job.salary || null,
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
    message: "Job published successfully!"
  };
}

async function searchJobs(keyword) {
  const { data, error } = await supabaseClient
    .from("jobs")
    .select("*")
    .ilike("title", `%${keyword}%`)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error.message);
    return [];
  }

  return data;
}
