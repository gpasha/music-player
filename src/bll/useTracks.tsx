import { useEffect, useState } from "react"
import { getTracks, type TrackListItemResource } from "../dal/api"

export function useTracks() {
  const [tracks, serTracks] = useState<TrackListItemResource[] | null>(null)

  useEffect(() => {
    getTracks().then(response => serTracks(response.data))
  }, [])

  return { tracks }
}
