import { useNavigate } from "react-router-dom";
import { authApi } from "../api/authApi";
import { useEffect } from "react";

export function useGuestGuard() {
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const verifyGuest = async () => {
      try {
        const res = await authApi.checkAuth();
        if (res.ok && isMounted) {
          navigate("/profile/settings", { replace: true });
        } else {
        }
      } catch {
      }
    }

    verifyGuest();

    return () => {
      isMounted = false;
    };
  }, [navigate]);
}