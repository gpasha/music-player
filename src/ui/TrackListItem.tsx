import clsx from "clsx"
import cls from "./TrackList.module.css"
import type { TrackListItemResource } from "../dal/api"

type Props = {
  track: TrackListItemResource
  isSelected: boolean
  onSelectTrack: (trackId: string) => void
}

export function TrackListItem({ track, isSelected, onSelectTrack }: Props) {

  const trackClasses = clsx({
    [cls.track]: true,
    [cls.selected]: isSelected
  })

  return (
    <li
      key={track.id}
      className={trackClasses}
      onClick={() => onSelectTrack(track.id)}
    >
      <p>{track.attributes.title}</p>
      <audio controls src={track.attributes.attachments[0].url}></audio>
    </li>
  )
}
