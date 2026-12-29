export default function TrainingLevels() {
  return (
    <div className="stairs">
      <div style={{ minHeight: 210, background: '#221834' }}>
        <h3 className="display" style={{ fontSize: 30 }}>
          Foundations
        </h3>
        <div style={{ fontWeight: 600 }}>New to AI</div>
        <p style={{ margin: 0, color: '#E4DDEE', lineHeight: 1.5 }}>
          Prompts that save time, and using AI safely.
        </p>
      </div>
      <div style={{ minHeight: 300, background: '#3A1C78' }}>
        <h3 className="display" style={{ fontSize: 30 }}>
          Applied
        </h3>
        <div style={{ fontWeight: 600 }}>Use it most days</div>
        <p style={{ margin: 0, color: '#E4DDEE', lineHeight: 1.5 }}>
          Shared prompts and assistants that know your documents.
        </p>
      </div>
      <div style={{ minHeight: 390, background: '#5A1FC0' }}>
        <h3 className="display" style={{ fontSize: 30 }}>
          Builder
        </h3>
        <div style={{ fontWeight: 600 }}>Technical staff</div>
        <p style={{ margin: 0, color: '#E4DDEE', lineHeight: 1.5 }}>
          Agents that carry out steps and connect to your systems.
        </p>
      </div>
    </div>
  )
}
