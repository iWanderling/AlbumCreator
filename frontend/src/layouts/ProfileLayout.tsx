import { ProfileHeader } from "../components/Headers/ProfileHeader";
import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import { editProfileApi } from "@/modules/profile/api/profileApi";

export function ProfileLayout() {
  const navigate = useNavigate();
  const [access, setAccess] = useState<boolean>(false);

  useEffect(() => {
    const downloadProfile = async () => {
      const res = await editProfileApi.getProfile();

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