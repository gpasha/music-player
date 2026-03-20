import { useTrackDetails } from "../bll/useTrackDetails"

type Props = {
  trackId: string | null
}

export function TrackDetails({ trackId }: Props) {
  const { trackDetails } = useTrackDetails(trackId)

  return (
    <div style={{ width: '50%' }}>
      <h1>Track Detail</h1>
      {(trackDetails?.id !== trackId && trackId) && <p>Loading...</p>}
      {trackDetails === null && !trackId && <p>No selected track</p>}
      {trackDetails !== null && trackId && (
        <>
          <h2>{trackDetails.attributes.title}</h2>
          <p>{trackDetails.attributes.lyrics}</p>
        </>
      )}
    </div>

  )
}
