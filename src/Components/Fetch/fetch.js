export const getAllVideos = async ({ signal }) => {
  const timeOutSignal = AbortSignal.timeout(10000);
  const combinedSignal = AbortSignal.any([signal, timeOutSignal]);

  try {
    const fetchUrl = import.meta.env.VITE_FETCH_API_URL;
    const response = await fetch(
      // `http://localhost:8000/api/v1/video/All_YtVideos?page=1&limit=10`,
      fetchUrl,
      {
        method: "GET",
        signal: combinedSignal,
      },
    );
    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message || "failed to fetch the videos");
    }
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError" || error.name === "TimeoutError") {
      throw new Error("Request took too long, Please try again....");
    }
  }
};

// export const getLikedstatus = async (videoId) => {
//   try {
//     const response = await fetch(
//       `http://localhost:8000/api/v1/like/likeStatus/${videoId}`,
//       {
//         method: "GET",
//         credentials: "include",
//       },
//     );
//     if (!response.ok) {
//       const errorData = await response.json().catch(() => null);
//       throw new Error(errorData?.message || "failed to fetch the videos");
//     }
//     return await response.json();
//   } catch (error) {
//     throw new Error(error);
//   }
// };

export const FETCH = async (url, options = {}) => {
  try {
    const response = await fetch(url, { ...options });
    if (!response.ok) {
      throw new Error("Error:", response);
    }
    return await response.json();
  } catch (error) {
    throw new Error("Error:", error);
  }
};
