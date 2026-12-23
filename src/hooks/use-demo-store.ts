"use client";

import { useSyncExternalStore } from "react";
import {
  DemoDatabase,
  getDemoDatabase,
  getDemoServerSnapshot,
  subscribeDemoStore,
  saveDemoDatabase,
} from "@/lib/demo-store";

export function useDemoStore() {
  const database = useSyncExternalStore(
    subscribeDemoStore,
    getDemoDatabase,
    getDemoServerSnapshot
  );

  function update(next: DemoDatabase): boolean {
    return saveDemoDatabase(next);
  }

  return { database, update };
}
