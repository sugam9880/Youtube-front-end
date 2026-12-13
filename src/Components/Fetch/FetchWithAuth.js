export const fetchWithAuth = async (url, options = {}) => {
  let response = await fetch(url, {
    ...options,
    credentials: "include",
  });
  // console.log("RESULT", response.status);
  let result = await response.json();
  // console.log("response", response.status);
  // console.log("response", result.message);
  // console.log("result", result);

  // console.log("message", result.message);
  // if (response.status === 401 && result.message === "Doesn't have token!") {
  //   alert("You are not loggedIn, Please Login First");
  //   // window.location.href = "/login";
  // }

  if (
    result.message === "Invalid Access Token" ||
    result.message === "jwt expired"
  ) {
    const refreshResponse = await fetch(
      // `http://localhost:8000/api/v1/users/refresh-token`,
      import.meta.env.VITE_REFRESH_TOKEN,
      {
        method: "POST",
        credentials: "include",
      },
    );
    console.log(refreshResponse.status);

    if (!refreshResponse.ok) {
      alert("refresh token didn't refreshed");
      window.location.href = "/login";
      throw new Error("Session expired, Please login again.");
    }
    response = await fetch(url, {
      ...options,
      credentials: "include",
    });
    if (!response.ok) {
      throw new Error("Request Failed");
    }
    result = await response.json();
  }
  return result;
};
