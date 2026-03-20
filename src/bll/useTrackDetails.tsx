import { useEffect, useState } from "react"
import { getTrackDetail, type TrackDetailsResource } from "../dal/api"

export function useTrackDetails(trackId: string | null) {
  const [trackDetails, setTrackDetails] = useState<TrackDetailsResource | null>(null)

  useEffect(() => {
    if (!trackId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTrackDetails(null)
      return
    }

    getTrackDetail(trackId).then(response => setTrackDetails(response.data))
  }, [trackId])

  return {
    trackDetails
  }
}
