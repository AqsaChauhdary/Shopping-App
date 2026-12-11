import { useEffect, useState } from 'react'

export default function useFetch(url) {
  const [result, setResult] = useState({ key: null, data: null, error: null })
  const [attempt, setAttempt] = useState(0)

  // Identifies the request we currently want. It changes with the URL or on retry.
  const key = `${attempt}:${url}`

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const response = await fetch(url, { signal: controller.signal })
        // fetch does not throw on 404 or 500, so we check it ourselves.
        if (!response.ok) {
          throw new Error(
            response.status === 404 ? 'Not found.' : `Request failed (${response.status}).`,
          )
        }
        const text = await response.text()
        // On the live site, load pictures through Netlify as well.
        const data = JSON.parse(
          import.meta.env.DEV ? text : text.replaceAll('https://cdn.dummyjson.com', '/cdn'),
        )
        setResult({ key, data, error: null })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setResult({ key, data: null, error: error.message })
        }
      }
    }

    load()
    // Cancel the old request so a slow response cannot overwrite a newer one.
    return () => controller.abort()
  }, [url, key])

  // Until the stored result belongs to the current request, we are still loading.
  const loading = result.key !== key

  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
    retry: () => setAttempt((n) => n + 1),
  }
}
