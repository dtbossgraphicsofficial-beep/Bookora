import { headers } from "next/headers";

import { defaultSiteUrl } from "@/lib/env";

/** Absolute origin for the current request, used in copy-link UI and emails. */
export async function getRequestOrigin() {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const proto = headerStore.get("x-forwarded-proto") ?? "http";

  if (!host) return defaultSiteUrl.replace(/\/$/, "");
  return `${proto}://${host}`;
}
