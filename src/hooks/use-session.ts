import { useEffect, useState } from "react";
import { User, Session } from "better-auth/types";
import { authClient } from "@/lib/auth";

type SessionData = {
  user: User;
  session: Session;
};

export function useSession() {
  const [data, setData] = useState<SessionData | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSession() {
      try {
        const currentSession = await authClient.getSession();
        if (currentSession.data?.user && currentSession.data?.session) {
          setData({ user: currentSession.data.user, session: currentSession.data.session });
        } else {
          setData(undefined);
        }
      } catch (error) {
        setData(undefined);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSession();
  }, []);

  return { data, isLoading };
}
