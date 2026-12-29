import { createContext, useContext } from 'react'

/** Lets one button pause every looping drawing on a page. */
export const MotionContext = createContext<{ paused: boolean; toggle: () => void }>({
  paused: false,
  toggle: () => {},
})

export const useMotion = () => useContext(MotionContext)
