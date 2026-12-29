import type { ReactNode } from 'react'

export const icons = {
  clean: (
    <>
      <path d="M6 14l16-8 16 8-16 8z" />
      <path d="M6 22l16 8 16-8" />
      <path d="M6 30l16 8 16-8" />
    </>
  ),
  ring: (
    <>
      <path d="M14 6l6 9-4 5c2 4 5 7 9 9l5-4 8 6c0 5-4 8-8 8C17 38 6 26 6 14c0-4 3-8 8-8z" />
    </>
  ),
  pen: (
    <>
      <path d="M8 36l3-10L29 8l7 7-18 18z" />
      <path d="M24 13l7 7" />
    </>
  ),
  loop: (
    <>
      <path d="M36 18A15 15 0 0 0 9 15" />
      <path d="M8 7v9h9" />
      <path d="M8 26a15 15 0 0 0 27 3" />
      <path d="M36 37v-9h-9" />
    </>
  ),
  ask: (
    <>
      <path d="M6 8h32v22H20l-9 8v-8H6z" />
      <path d="M15 16h14M15 22h9" />
    </>
  ),
  plug: (
    <>
      <path d="M15 6v10M29 6v10M10 16h24v6a12 12 0 0 1-24 0z" />
      <path d="M22 34v6" />
    </>
  ),
  doc: (
    <>
      <path d="M10 5h17l8 8v26H10z" />
      <path d="M16 20h13M16 26h13M16 32h8" />
    </>
  ),
  grid: (
    <>
      <path d="M6 6h14v14H6zM24 6h14v14H24zM6 24h14v14H6zM24 24h14v14H24z" />
    </>
  ),
  who: (
    <>
      <circle cx="22" cy="14" r="7" fill="#863BFF" stroke="#C9A9FF" />
      <path d="M10 38c0-8 5-13 12-13s12 5 12 13" />
    </>
  ),
  talk: (
    <>
      <path d="M4 8h24v15H15l-6 6v-6H4z" />
      <path d="M33 17h7v14h-4v6l-6-6H19v-3" stroke="#47BFFF" />
    </>
  ),
  look: (
    <>
      <circle cx="19" cy="19" r="12" />
      <path d="M28 28l11 11" />
      <path d="M14 19h10" stroke="#47BFFF" />
    </>
  ),
  cut: (
    <>
      <path d="M6 6h14v14H6z" fill="#863BFF" />
      <path d="M24 6h14v14H24zM6 24h14v14H6zM24 24h14v14H24z" strokeDasharray="3 5" />
    </>
  ),
  make: (
    <>
      <path d="M6 8h32v24H6zM6 15h32" />
      <path d="M22 21l14 7-6 2-3 6z" fill="#47BFFF" stroke="#47BFFF" />
    </>
  ),
  test: (
    <>
      <path d="M6 6v32h32" />
      <path d="M12 30l8-9 6 5 11-14" stroke="#47BFFF" />
    </>
  ),
  key: (
    <>
      <circle cx="14" cy="22" r="8" />
      <path d="M22 22h17M33 22v7M39 22v5" />
    </>
  ),
  cap: (
    <>
      <path d="M4 17l18-9 18 9-18 9z" />
      <path d="M12 22v9c5 5 15 5 20 0v-9M40 17v11" />
    </>
  ),
  school: (
    <>
      <path d="M6 38V18l16-10 16 10v20z" />
      <path d="M18 38V27h8v11" />
    </>
  ),
  phone: (
    <>
      <rect x="12" y="4" width="20" height="36" rx="4" />
      <path d="M19 34h6" />
    </>
  ),
  clock: (
    <>
      <circle cx="22" cy="22" r="16" />
      <path d="M22 12v11l7 4" stroke="#47BFFF" />
    </>
  ),
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof icons
