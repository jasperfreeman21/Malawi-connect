
/* MALAWI CONNECT - AUTHENTICATION */

async function registerUser(email, password, fullName) {
  try {
    const { data, error } =
      await supabaseClient.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: fullName
          }
        }
      });

    if (error) throw error;

    return {
      success: true,
      data: data,
      message: "Account created successfully!"
    };

  } catch (error) {
    return {
      success: false,
      message: error.message
    };
  }
}

async function loginUser(email, password) {
  try {
    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
      });

    if (error) throw error;

    return {
      success: true,
      data: data,
      message: "Login successful!"
    };

  } catch (error) {
    return {
      success: false,
      message: error.message
    };
  }
}

async function logoutUser() {
  const { error } = await supabaseClient.auth.signOut();

  if (error) {
    return { success: false, message: error.message };
  }

  return { success: true, message: "Logged out successfully." };
}

async function getCurrentUser() {
  const { data, error } =
    await supabaseClient.auth.getUser();

  if (error) return null;

  return data.user;
}
