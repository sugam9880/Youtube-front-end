import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Loading from "../Loading/loading";
import SuccessMessage from "../SuccessMessage/successMessage";

export default function Logout() {
  const [resData, setResData] = useState(null);
  const location = useLocation();
  const logout = async () => {
    try {
      const response = await fetch(
        import.meta.env.VITE_LOGOUT_URL, // .env variables
        {
          method: "POST",
          credentials: "include",
        },
      );
      const result = await response.json();
      console.log(result);

      setResData(result);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    if (location.pathname == "/logout") {
      logout();
    }
  }, [location.pathname]);

  return resData ? (
    <SuccessMessage
      title="Successfully logged out"
      message="See you again soon. Your session has ended safely."
      primary={{ label: "Sign in again", to: "/login" }}
      secondary={{ label: "Back to home", to: "/" }}
    />
  ) : (
    <Loading message="Signing you out..." />
  );
}
