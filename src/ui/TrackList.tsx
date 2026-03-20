import { useTracks } from "../bll/useTracks"

type Props = {
  selectedTrackId: string | null
  onSelectTrack: (trackId: string) => void
}

export function TrackList({ selectedTrackId, onSelectTrack }: Props) {
  const { tracks } = useTracks();

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      <h1>Track List</h1>
      <ul>
        {tracks?.length && tracks?.map(track => (
          <li
            key={track.id}
            style={{
              display: 'flex', flexDirection: 'column', padding: '20px',
              border: selectedTrackId === track.id ? '1px solid orange' : '1px solid transparent'
            }}
            onClick={() => onSelectTrack(track.id)}
          >
            <p>{track.attributes.title}</p>
            <audio controls src={track.attributes.attachments[0].url}></audio>
          </li>
        ))}

      </ul>
    </div>
  )
}
