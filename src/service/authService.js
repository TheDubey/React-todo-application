const BASE_URL = "http://localhost:3001/user";

export const registerUser = async (userdata) => {
  const res = await fetch(`${BASE_URL}?email=${userdata.email}`);
  if (!res.ok) {
    throw new Error("Error checking existing user");
  }

  const existingUser = await res.json();

  if (existingUser.length > 0) {
    throw new Error("Email already registered");
  }

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userdata),
  });

  if (!response.ok) {
    throw new Error("Failed to register user");
  }

  return response.json();
};

export const callLoginUser = async (loginData) => {
  const res = await fetch(`${BASE_URL}?email=${loginData.email}&password=${loginData.password}`)

  if (!res.ok) {
    throw new Error("Error checking user");
  }
  const matchedUser = await res.json();

  if (matchedUser.length === 0) {
    throw new Error("Invalid email or password");
  }

  return matchedUser[0]; // returns logged-in user data

}

export const getUserListAPI = async () => {
  const response = await fetch(BASE_URL, {
    method: "GET"
  })

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }
  return response.json();
}

//Get user by id

export const getUserById = async (userId) =>{
  const response = await fetch(`${BASE_URL}/${userId}`,{
    method :"GET"
  })
  if(!response.ok)
  {
    throw new Error("Failed to get user")
  }
  return response.json();
}

//Add user

export const addUser = async (data) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const updateUser = async (data, id) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT", // ✅ or "PATCH"
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};

//
export const deletUser = async (id) =>{
  const response = await fetch(`${BASE_URL}/${id}`,{
    method :"DELETE"
  })
  return response.json()
}