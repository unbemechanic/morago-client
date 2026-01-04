export const apiRequest = async (url, options = {}) => {
  let token = localStorage.getItem("token");

  options.headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  // Include cookies so HttpOnly refresh token is sent
  options.credentials = "include";

  let response = await fetch(url, options);

  // If access token expired, try refresh
  if (response.status === 401) {
    token = await refreshAccessToken();
    if (!token) throw new Error("Unauthorized");

    options.headers.Authorization = `Bearer ${token}`;
    response = await fetch(url, options);
  }

  return response.json();
};

const refreshAccessToken = async () => {
  try {
    const response = await fetch("http://localhost:8080/auth/token/refresh", {
      method: "POST",
      credentials: "include",
    });
    if (!response.ok) throw new Error("Refresh failed");

    const data = await response.json();
    localStorage.setItem("token", data.accessToken);
    return data.accessToken;
  } catch (err) {
    console.error("Failed to refresh token", err);
    return null;
  }
};
