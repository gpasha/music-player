import { useTracks } from "../bll/useTracks"
import cls from "./TrackList.module.css"
import { TrackListItem } from "./TrackListItem"

type Props = {
  selectedTrackId: string | null
  onSelectTrack: (trackId: string) => void
}

export function TrackList({ selectedTrackId, onSelectTrack }: Props) {
  const { tracks } = useTracks()

  if (!tracks) {
    return <h1>No tracks</h1>
  }

  return (
    <div className={cls.container}>
      <h1>Track List:</h1>
      <ul className={cls.tracks}>
        {tracks?.length && tracks?.map(track => (
          <TrackListItem
            track={track}
            isSelected={track.id === selectedTrackId}
            onSelectTrack={onSelectTrack}
          />
        ))}
      </ul>
    </div>
  )
}
