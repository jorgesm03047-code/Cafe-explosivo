export interface YouTubePlayer {
  playVideo(): void
  pauseVideo(): void
  destroy(): void
}

interface YouTubeAPI {
  Player: new (element: HTMLIFrameElement, options: {
    events: {
      onReady(): void
      onError(): void
    }
  }) => YouTubePlayer
}

declare global {
  interface Window {
    YT?: YouTubeAPI
    onYouTubeIframeAPIReady?: () => void
  }
}

let apiPromise: Promise<YouTubeAPI> | undefined

export function loadYouTubeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  if (apiPromise) return apiPromise

  apiPromise = new Promise<YouTubeAPI>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    script.async = true
    const previous = window.onYouTubeIframeAPIReady
    const timeout = window.setTimeout(fail, 15000)

    function fail() {
      window.clearTimeout(timeout)
      script.remove()
      apiPromise = undefined
      reject(new Error('El reproductor de YouTube no está disponible'))
    }

    script.onerror = fail
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout)
      previous?.()
      if (window.YT?.Player) resolve(window.YT)
      else fail()
    }
    document.head.append(script)
  })
  return apiPromise
}
