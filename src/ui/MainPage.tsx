import { TrackDetails } from "./TrackDetails";
import { TrackList } from "./TrackList";
import { useTrackSelection } from "../bll/useTrackSelection";

export function MainPage() {
  const {
    selectedTrackId,
    onSelectTrack,
    onReset
  } = useTrackSelection()

  return (
    <div style={{ display: "flex", width: '100%', gap: '30px' }}>
      <div style={{ width: '50%' }}>
        <button onClick={onReset}>Reset Selection</button>
        <TrackList
          selectedTrackId={selectedTrackId}
          onSelectTrack={onSelectTrack}
        />
      </div>
      <TrackDetails trackId={selectedTrackId} />
    </div>
  )
}
