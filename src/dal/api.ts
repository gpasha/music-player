
const apiUrl = import.meta.env.VITE_API_HOST_NAME
const apiKey = import.meta.env.VITE_API_KEY

type TrackListItemAttributes = {
  title: string
  attachments: Array<{
    url: string
  }>
}

export type TrackListItemResource = {
  id: string
  attributes: TrackListItemAttributes
}

type GetTrackListOutput = {
  data: TrackListItemResource[]
}

export const getTracks = () => {
  const promise: Promise<GetTrackListOutput> = fetch(apiUrl + '/playlists/tracks', {
    headers: {
      'api-key': apiKey
    }
  }).then(data => data.json())

  return promise
}

type TrackDetailsAttributes = {
  title: string
  lyrics: string | null
}

export type TrackDetailsResource = {
  id: string
  attributes: TrackDetailsAttributes
}

type GetTrackDetailsOutput = {
  data: TrackDetailsResource
}

export const getTrackDetail = (trackId: string) => {
  const promise: Promise<GetTrackDetailsOutput> = fetch(apiUrl + '/playlists/tracks/' + trackId, {
    headers: {
      'api-key': apiKey
    }
  }).then(data => data.json())

  return promise
}
