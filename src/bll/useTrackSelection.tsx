import { useState } from "react";

export function useTrackSelection() {
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null)

  const onSelectTrack = (trackId: string) => {
    setSelectedTrackId(trackId)
  }

  const onReset = () => {
    setSelectedTrackId(null)
  }

  return {
    selectedTrackId,
    onSelectTrack,
    onReset
  }
}
