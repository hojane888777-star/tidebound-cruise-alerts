import { queryOptions, useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

/** Email of the signed-in user, or null. Refreshed by the auth listener in __root.tsx. */
export const sessionEmailQueryOptions = queryOptions({
  queryKey: ["auth", "session-email"],
  queryFn: async (): Promise<string | null> => {
    const { data } = await supabase.auth.getSession();
    return data.session?.user.email ?? null;
  },
});

export function useSessionEmail() {
  return useQuery(sessionEmailQueryOptions).data ?? null;
}
