import ProfileHeader from "../pages/profile/components/ui/ProfileHeader"
import { Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react";

export default function ProfileLayout() {
  const navigate = useNavigate();
  const [access, setAccess] = useState<boolean>(false);

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await fetch("/api/profile", {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });

      if (!res.ok) {
        setAccess(false);
        navigate("/login");
      }
      else setAccess(true);
    }

    downloadProfile();
  }, []);

  return (access &&
    <>
      <ProfileHeader />
      <Outlet />
    </>
  )
}