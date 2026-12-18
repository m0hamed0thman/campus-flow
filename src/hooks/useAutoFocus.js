import { useEffect, useRef } from 'react'

// Attach the returned ref to an input and it receives focus when the component mounts.
export default function useAutoFocus() {
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return ref
}
