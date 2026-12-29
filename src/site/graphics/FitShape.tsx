/** Off-the-shelf software as a box that doesn't fill the job's shape, beside custom software that does. */
export default function FitShape({ kind }: { kind: 'boxed' | 'fitted' }) {
  return kind === 'boxed' ? (
    <svg
      viewBox="0 0 320 245"
      width="100%"
      role="img"
      aria-label="A plain box sitting inside an uneven shape, leaving gaps around it"
    >
      <defs>
        <pattern
          id="hh"
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <path d="M0 0V9" stroke="#FFC766" strokeWidth="3" />
        </pattern>
      </defs>
      <path
        className="shape-gap"
        d="M60 40 H150 V20 H230 V70 H280 V150 H235 V215 H150 V190 H90 V225 H40 V120 H60 Z"
        fill="url(#hh)"
      />
      <rect className="shape-box" x="92" y="72" width="140" height="116" rx="6" fill="#5B5270" />
      <path
        d="M60 40 H150 V20 H230 V70 H280 V150 H235 V215 H150 V190 H90 V225 H40 V120 H60 Z"
        fill="none"
        stroke="#F5F1FB"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  ) : (
    <svg
      viewBox="0 0 320 245"
      width="100%"
      role="img"
      aria-label="The same uneven shape, filled completely"
    >
      <path
        className="shape-grow"
        d="M60 40 H150 V20 H230 V70 H280 V150 H235 V215 H150 V190 H90 V225 H40 V120 H60 Z"
        fill="#863BFF"
      />
      <path
        d="M60 40 H150 V20 H230 V70 H280 V150 H235 V215 H150 V190 H90 V225 H40 V120 H60 Z"
        fill="none"
        stroke="#F5F1FB"
        strokeWidth="4"
        strokeLinejoin="round"
      />
    </svg>
  )
}
