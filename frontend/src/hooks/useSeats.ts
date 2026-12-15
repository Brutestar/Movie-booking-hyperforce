import { useEffect, useState } from "react";
import { getJson, hasCatalogApi, type Seat } from "../services/api";

export function useSeats(showId?: string) {
  const [result, setResult] = useState<{ id: string; seats: Seat[]; error?: string }>();
  useEffect(() => {
    if (!hasCatalogApi || !showId) return;
    let active = true;
    getJson<Seat[]>("/api/shows/" + encodeURIComponent(showId) + "/seats").then(
      seats => { if (active) setResult({ id: showId, seats }); },
      () => { if (active) setResult({ id: showId, seats: [], error: "Could not load seats." }); },
    );
    return () => { active = false; };
  }, [showId]);
  return result?.id === showId ? result : undefined;
}
