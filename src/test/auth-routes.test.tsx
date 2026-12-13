import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

function routeIdsFor(path: string) {
  const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  return router.matchRoutes(path).map((match) => match.routeId);
}

describe("Signed-in area", () => {
  it("puts /app behind the sign-in gate", () => {
    expect(routeIdsFor("/app")).toEqual(["__root__", "/_authenticated", "/_authenticated/app"]);
  });

  it("keeps the landing, sign-in and sign-up pages public", () => {
    for (const path of ["/", "/auth", "/signup"]) {
      expect(routeIdsFor(path)).not.toContain("/_authenticated");
    }
  });
});
