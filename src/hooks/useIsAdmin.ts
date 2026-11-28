import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMe } from "../services/account";

export function useIsAdmin() {
  const userId = useAuth().user?.id;
  const [admin, setAdmin] = useState<{ id: string; is: boolean } | null>(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    getMe()
      .then((me) => !cancelled && setAdmin({ id: userId, is: !!me.is_admin }))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [userId]);

  return !!userId && admin?.id === userId && admin.is;
}
