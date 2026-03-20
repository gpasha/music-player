import { TrackDetails } from "./TrackDetails";
import { TrackList } from "./TrackList";
import { useTrackSelection } from "../bll/useTrackSelection";
import cls from "./MainPage.module.css"

export function MainPage() {
  const {
    selectedTrackId,
    onSelectTrack,
    onReset
  } = useTrackSelection()

  return (
    <div className={cls.container}>
      <div className={cls.tracks}>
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
