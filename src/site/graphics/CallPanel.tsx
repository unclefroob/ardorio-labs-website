const BARS = [10, 22, 14, 30, 18, 8, 24, 34, 16, 26, 12, 20, 8]

/** A PathIQ practice call. `big` is the larger, animated version at the top of the PathIQ page. */
export default function CallPanel({ big }: { big?: boolean }) {
  return (
    <div
      className="panel"
      style={{
        background: '#0E1B2C',
        borderColor: 'rgba(120,170,255,.28)',
        padding: big ? 36 : 24,
        display: 'flex',
        flexDirection: 'column',
        gap: big ? 20 : 14,
        fontSize: big ? 20 : 16,
        lineHeight: 1.5,
      }}
    >
      <div
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
      >
        <span style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
          <span
            style={{
              width: 9,
              height: 9,
              flex: 'none',
              borderRadius: '50%',
              background: '#38D39F',
            }}
          />
          On a call with Priya Nair
        </span>
        <span style={{ fontSize: 14, color: '#A9BCD2' }}>Example simulation</span>
      </div>
      <div
        className={big ? 'lights-2' : undefined}
        style={{
          alignSelf: 'flex-start',
          maxWidth: '84%',
          background: '#1A2E47',
          borderRadius: '14px 14px 14px 4px',
          padding: '13px 16px',
        }}
      >
        And what does that do to my total?
      </div>
      <div
        className={big ? 'lights-17' : undefined}
        style={{
          alignSelf: 'flex-end',
          maxWidth: '84%',
          background: '#2F62E0',
          borderRadius: '14px 14px 4px 14px',
          padding: '13px 16px',
        }}
      >
        Only by the fees. I will walk you through it.
      </div>
      <div
        className="waveform"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          height: 36,
          marginTop: 4,
          color: '#A9BCD2',
          fontSize: 15,
        }}
      >
        {BARS.map((height, i) => (
          <span
            key={i}
            style={{
              animationDelay: `-${((i * 0.37) % 1.2).toFixed(2)}s`,
              width: 3,
              height,
              background: '#7FB0FF',
              borderRadius: 2,
            }}
            aria-hidden="true"
          />
        ))}
        <span className="waveform-label" style={{ marginLeft: 12 }}>
          The student is speaking
        </span>
      </div>
    </div>
  )
}
