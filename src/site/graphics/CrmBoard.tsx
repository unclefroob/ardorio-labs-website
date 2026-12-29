export default function CrmBoard() {
  return (
    <>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 18 }}>
        <span style={{ fontWeight: 600, fontSize: 18 }}>Jobs this month</span>
        <span className="caption">Example with made-up data</span>
      </div>
      <div className="scroll-x">
        <div
          className="board"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
            gap: 12,
            fontSize: 15,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="caption">Site visit booked</span>
            <div
              style={{
                borderRadius: 10,
                padding: '13px 14px',
                background: '#221834',
                border: '1px solid rgba(201,169,255,.14)',
              }}
            >
              <div style={{ fontWeight: 600 }}>Harbour Fitout</div>
              <div style={{ marginTop: 3, fontSize: 14, color: '#BDB3CC' }}>Thursday, 9am</div>
            </div>
            <div
              style={{
                borderRadius: 10,
                padding: '13px 14px',
                background: '#221834',
                border: '1px solid rgba(201,169,255,.14)',
              }}
            >
              <div style={{ fontWeight: 600 }}>Coastal Dental</div>
              <div style={{ marginTop: 3, fontSize: 14, color: '#BDB3CC' }}>Waiting on plans</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="caption">Quote sent</span>
            <div
              className="card-move"
              style={{
                borderRadius: 10,
                padding: '13px 14px',
                background: '#33186A',
                border: '1px solid #A876FF',
              }}
            >
              <div style={{ fontWeight: 600 }}>Bayside Homes</div>
              <div style={{ position: 'relative', marginTop: 3, fontSize: 14, color: '#E3D2FF' }}>
                <span className="before-move">No reply yet</span>
                <span
                  className="after-move"
                  style={{ position: 'absolute', left: 0, top: 0 }}
                  aria-hidden="true"
                >
                  Said yes today
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="caption">Won</span>
            <div
              style={{ height: 68, borderRadius: 10, border: '1px dashed rgba(201,169,255,.35)' }}
            />
            <div
              style={{
                borderRadius: 10,
                padding: '13px 14px',
                background: '#221834',
                border: '1px solid rgba(201,169,255,.14)',
              }}
            >
              <div style={{ fontWeight: 600 }}>Metro Clinics</div>
              <div style={{ marginTop: 3, fontSize: 14, color: '#BDB3CC' }}>Starts Monday</div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="lights-12"
        style={{
          marginTop: 18,
          background: '#0B0713',
          borderRadius: 12,
          padding: '18px 20px',
          fontSize: 16,
          lineHeight: 1.55,
        }}
      >
        <div style={{ color: '#C9A9FF', fontWeight: 600, marginBottom: 6 }}>
          Follow-up drafted for Bayside Homes
        </div>
        Hi Karen, checking you got the quote for the kitchen. We’ve had a spot open up in March.
        <div style={{ marginTop: 14 }}>
          <span
            className="press"
            style={{
              display: 'inline-block',
              padding: '9px 20px',
              borderRadius: 999,
              background: '#7A2BF5',
              fontWeight: 600,
            }}
          >
            Send
          </span>
        </div>
      </div>
    </>
  )
}
