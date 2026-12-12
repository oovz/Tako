import { createTaskSettingsSnapshot } from "@/src/runtime/settings-snapshot"

// Earlier queue formats predate per-task Save As preferences.
export function historicalSnapshot(
  ...args: Parameters<typeof createTaskSettingsSnapshot>
) {
  const snapshot = createTaskSettingsSnapshot(...args)
  delete snapshot.suppressSaveAsDialog
  return snapshot
}

export function historicalSnapshotWithDestinationName(
  ...args: Parameters<typeof createTaskSettingsSnapshot>
) {
  const snapshot = historicalSnapshot(...args)
  return { ...snapshot, destination: snapshot.destination.kind }
}
