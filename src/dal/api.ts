
// const apiUrl = import.meta.env.VITE_API_HOST_NAME
const apiUrl = "https://musicfun.it-incubator.app/api/1.0"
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

const getHeaders = () => {
  if (!apiKey) {
    return undefined
  }

  return {
    'api-key': apiKey
  }
}

export const getTracks = () => {
  const promise: Promise<GetTrackListOutput> = fetch(apiUrl + '/playlists/tracks', {
    headers: getHeaders()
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
    headers: getHeaders()
  }).then(data => data.json())

  return promise
}
