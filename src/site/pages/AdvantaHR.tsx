import { Link } from 'react-router-dom'
import {
  Button,
  Hero,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Talk,
  SitePage,
} from '../components'
import WaitlistForm from '../WaitlistForm'

export default function AdvantaHR() {
  return (
    <SitePage page="AdvantaHR">
      <Hero
        title="Hear about it before the exit interview"
        kicker="Advanta HR, psychosocial risk software, launching soon"
        intro="A wellbeing and psychosocial risk platform for HR. Ask staff a few short questions, see which teams are under strain and record what you did."
        note="Join for early access before launch."
      >
        <WaitlistForm />
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <div style={{ position: 'relative' }}>
          <div className="glow" aria-hidden="true" />
          <div
            className="panel roomy"
            style={{ background: '#0B1F2A', borderColor: 'rgba(127,240,207,.28)' }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 16,
                flexWrap: 'wrap',
                marginBottom: 18,
              }}
            >
              <h2 className="display size-m">Where the pressure is this week</h2>
              <span style={{ fontSize: 15, color: '#B5CBD0' }}>Preview with made-up data</span>
            </div>
            <div className="cols-3" style={{ gap: 16, marginBottom: 22 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
                  background: '#102C38',
                  borderRadius: 10,
                  padding: '14px 18px',
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Staff who replied</span>
                <span style={{ fontWeight: 600, fontSize: 22 }}>71%</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
                  background: '#102C38',
                  borderRadius: 10,
                  padding: '14px 18px',
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Teams to look at</span>
                <span style={{ fontWeight: 600, fontSize: 22 }}>2</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
                  background: '#102C38',
                  borderRadius: 10,
                  padding: '14px 18px',
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Actions still open</span>
                <span style={{ fontWeight: 600, fontSize: 22 }}>4</span>
              </div>
            </div>
            <div
              className="scroll-x"
              tabIndex={0}
              role="region"
              aria-label="Example results by team"
            >
              <table
                style={{
                  width: '100%',
                  minWidth: 780,
                  tableLayout: 'fixed',
                  borderCollapse: 'separate',
                  borderSpacing: 6,
                  fontSize: 16,
                }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Team
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Workload
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Role clarity
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Support
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Job control
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#B5CBD0',
                        padding: '6px 8px',
                      }}
                    >
                      Recognition
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: 8,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Operations
                    </th>
                    <td
                      className="cell-hot"
                      style={{
                        animationDelay: '0.00s',
                        background: '#7FF0CF',
                        color: '#06251F',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      High
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.25s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.50s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.75s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '1.00s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: 8,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Customer care
                    </th>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.00s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.25s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-hot"
                      style={{
                        animationDelay: '0.50s',
                        background: '#7FF0CF',
                        color: '#06251F',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      High
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.75s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '1.00s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: 8,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Warehouse
                    </th>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.00s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.25s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.50s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.75s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '1.00s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: 8,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Finance
                    </th>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.00s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.25s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.50s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.75s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '1.00s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: 8,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      Marketing
                    </th>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.00s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.25s',
                        background: '#1A7868',
                        color: '#FFFFFF',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Watch
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.50s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '0.75s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                    <td
                      className="cell-in"
                      style={{
                        animationDelay: '1.00s',
                        background: '#123A3A',
                        color: '#C6F3E6',
                        borderRadius: 8,
                        padding: '15px 14px',
                        fontWeight: 600,
                      }}
                    >
                      Fine
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <PauseButton />
      </section>
      <section className="tint">
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '20ch', marginBottom: 18 }}>
            A four-question pulse survey, and nobody sees your name
          </h2>
          <p className="copy" style={{ marginBottom: 48 }}>
            It covers workload, role clarity, support and job control. HR picks the wording and how
            often it goes out. Managers see the trend and never one person’s answers.
          </p>
          <div className="cols-2" style={{ gap: 28, alignItems: 'stretch' }}>
            <fieldset
              className="panel"
              style={{
                margin: 0,
                background: '#0B1F2A',
                borderColor: 'rgba(127,240,207,.28)',
                padding: 32,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <legend
                style={{
                  float: 'left',
                  width: '100%',
                  fontSize: 22,
                  lineHeight: 1.35,
                  fontWeight: 600,
                  padding: 0,
                  marginBottom: 10,
                }}
              >
                This week, was your workload manageable in the time available?
              </legend>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  minHeight: 52,
                  padding: '0 18px',
                  borderRadius: 12,
                  border: '1px solid rgba(143,214,220,.35)',
                  fontSize: 17,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="wl"
                  style={{ width: 20, height: 20, accentColor: '#4FD7B1' }}
                />
                Manageable
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  minHeight: 52,
                  padding: '0 18px',
                  borderRadius: 12,
                  border: '1px solid rgba(143,214,220,.35)',
                  fontSize: 17,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="wl"
                  defaultChecked
                  style={{ width: 20, height: 20, accentColor: '#4FD7B1' }}
                />
                Heavy
              </label>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  minHeight: 52,
                  padding: '0 18px',
                  borderRadius: 12,
                  border: '1px solid rgba(143,214,220,.35)',
                  fontSize: 17,
                  cursor: 'pointer',
                }}
              >
                <input
                  type="radio"
                  name="wl"
                  style={{ width: 20, height: 20, accentColor: '#4FD7B1' }}
                />
                Overloaded
              </label>
            </fieldset>
            <div
              className="panel"
              style={{ background: '#0B1F2A', borderColor: 'rgba(127,240,207,.28)', padding: 32 }}
            >
              <div className="caption" style={{ color: '#B5CBD0' }}>
                Illustration
              </div>
              <div
                style={{ display: 'flex', gap: 12, flexWrap: 'wrap', margin: '16px 0 20px' }}
                aria-hidden="true"
              >
                <span
                  className="lights-2"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#4FD7B1',
                    display: 'block',
                  }}
                />
                <span
                  className="lights-7"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#4FD7B1',
                    display: 'block',
                  }}
                />
                <span
                  className="lights-12"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#4FD7B1',
                    display: 'block',
                  }}
                />
                <span
                  className="lights-17"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#4FD7B1',
                    display: 'block',
                  }}
                />
                <span
                  className="lights-22"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: '#4FD7B1',
                    display: 'block',
                  }}
                />
              </div>
              <div
                style={{
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  paddingTop: 18,
                  fontSize: 17,
                }}
              >
                A team’s answers stay hidden until five people reply.
                <div
                  className="lights-32"
                  style={{
                    marginTop: 12,
                    background: '#102C38',
                    borderRadius: 10,
                    padding: '14px 18px',
                    fontWeight: 600,
                  }}
                >
                  Now the team’s result can show
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">What happens after someone says they’re struggling</h2>
            <p className="copy">
              HR sees which team it is and what’s driving it. Someone takes it on, tries something
              and checks it helped, then staff hear what was done.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <div
              className="panel roomy"
              style={{ background: '#0B1F2A', borderColor: 'rgba(127,240,207,.28)' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <span style={{ fontWeight: 600, fontSize: 20 }}>Workload in Operations</span>
                <span style={{ fontSize: 15, color: '#B5CBD0' }}>Made-up example</span>
              </div>
              <div
                className="lights-2"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px minmax(0,1fr)',
                  gap: 16,
                  padding: '15px 0',
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  fontSize: 17,
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Raised</span>
                <span style={{ fontWeight: 500 }}>High for three weeks</span>
              </div>
              <div
                className="lights-12"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px minmax(0,1fr)',
                  gap: 16,
                  padding: '15px 0',
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  fontSize: 17,
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Owner</span>
                <span style={{ fontWeight: 500 }}>Priya, back to it on 14 March</span>
              </div>
              <div
                className="lights-22"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px minmax(0,1fr)',
                  gap: 16,
                  padding: '15px 0',
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  fontSize: 17,
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Tried</span>
                <span style={{ fontWeight: 500 }}>Two extra people on Fridays</span>
              </div>
              <div
                className="lights-32"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px minmax(0,1fr)',
                  gap: 16,
                  padding: '15px 0',
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  fontSize: 17,
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Since then</span>
                <span style={{ fontWeight: 500 }}>
                  <span style={{ color: '#7FF0CF' }}>Better in the last two pulses</span>
                </span>
              </div>
              <div
                className="lights-42"
                style={{
                  display: 'grid',
                  gridTemplateColumns: '110px minmax(0,1fr)',
                  gap: 16,
                  padding: '15px 0',
                  borderTop: '1px solid rgba(143,214,220,.3)',
                  fontSize: 17,
                }}
              >
                <span style={{ color: '#B5CBD0' }}>Staff told</span>
                <span style={{ fontWeight: 500 }}>Yes, in Monday’s update</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">For the things people won’t say in a survey</h2>
            <p className="copy">
              Staff can report confidentially, or anonymously and still get a reply. Whistleblower
              reports stay separate, and investigators only see their own cases.
            </p>
          </div>
          <div style={{ position: 'relative' }}>
            <div className="glow" aria-hidden="true" />
            <div
              className="panel roomy"
              style={{ background: '#0B1F2A', borderColor: 'rgba(127,240,207,.28)' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ fontSize: 15, color: '#B5CBD0' }}>Example private thread</div>
                <div className="lights-2" style={{ alignSelf: 'flex-start', maxWidth: '86%' }}>
                  <div style={{ fontSize: 14, color: '#B5CBD0', marginBottom: 5 }}>
                    Someone, name hidden
                  </div>
                  <div style={{ background: '#102C38', borderRadius: 14, padding: '14px 18px' }}>
                    I don’t feel safe raising this with my manager.
                  </div>
                </div>
                <div className="lights-17" style={{ alignSelf: 'flex-end', maxWidth: '86%' }}>
                  <div style={{ fontSize: 14, color: '#B5CBD0', marginBottom: 5 }}>
                    Assigned investigator
                  </div>
                  <div style={{ background: '#1F6F63', borderRadius: 14, padding: '14px 18px' }}>
                    Thanks for telling us. When did it start?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap band">
        <div className="cols-2" style={{ alignItems: 'start' }}>
          <h2 className="display size-l">Psychosocial hazards, on the record</h2>
          <div className="stack">
            <p className="copy">
              Australian employers have a duty to manage psychosocial risks, and Victoria has its
              own regulations. Advanta keeps each hazard, what you did and when you checked in one
              place. It doesn’t give legal advice, and what you do stays your decision.
            </p>
            <MoreLink href="/advanta-hr/people-at-work-survey-replacement#duties">
              What employers have to do
            </MoreLink>
            <MoreLink href="/advanta-hr/psychosocial-hazards-examples">
              Psychosocial hazards, with examples
            </MoreLink>
            <MoreLink href="/advanta-hr/psychosocial-risk-register-template">
              Free risk register template
            </MoreLink>
          </div>
        </div>
      </section>
      <Questions title="Questions about psychosocial risk">
        <Question q="What is a psychosocial hazard?" open>
          Safe Work Australia describes it as anything at work that could cause psychological harm,
          such as job demands, low job control, poor support or lack of role clarity.
        </Question>
        <Question q="What replaces the People at Work survey?">
          It closed on 2 October 2026. Advanta’s pulse helps you spot problems early, but isn’t a
          like-for-like swap for a full risk assessment.{' '}
          <Link
            to="/advanta-hr/people-at-work-survey-replacement"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            Compare the other tools
          </Link>
          .
        </Question>
        <Question q="Can managers see who said what?">
          No. They only see team results, once at least five people have replied.
        </Question>
      </Questions>
      <Talk
        title="We make software for problems like this"
        text="We also make CRMs, staff apps, internal tools and full products for clients."
      >
        <Button href="/contact">Talk to us about a build</Button>
        <Button href="/" outline>
          See custom builds
        </Button>
      </Talk>
    </SitePage>
  )
}
