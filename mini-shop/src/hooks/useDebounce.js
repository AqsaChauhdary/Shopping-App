import { useEffect, useState } from 'react'

// Returns `value` only after it has stopped changing for `delay` milliseconds.
export default function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delay)
    // Runs before the next effect: a new keystroke cancels the old timer.
    return () => clearTimeout(timerId)
  }, [value, delay])

  return debouncedValue
}
