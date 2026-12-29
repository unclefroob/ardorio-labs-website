import {
  Actions,
  Button,
  Figure,
  Hero,
  MoreLink,
  PauseButton,
  Question,
  Questions,
  Talk,
  SitePage,
} from '../components'

export default function PeopleAtWork() {
  return (
    <SitePage page="PeopleAtWork">
      <Hero
        title="The People at Work survey has closed. What now?"
        kicker="People at Work survey replacement options"
        intro="Employers still have to manage psychosocial risks. Here’s what the regulators say, and what you can use instead."
        note="Checked on 29 December 2026. We make Advanta HR, one of the tools mentioned."
      >
        <Actions>
          <Button href="#options">Compare the options</Button>
          <Button href="#duties" outline>
            What you still have to do
          </Button>
        </Actions>
      </Hero>
      <section className="wrap" style={{ paddingBottom: 110 }}>
        <Figure>
          <div className="dates">
            <div className="lights-7">
              <div className="display" style={{ fontSize: 23 }}>
                1 December 2025
              </div>
              <p style={{ margin: '8px 0 0', color: '#D6CDE2', lineHeight: 1.5 }}>
                Victoria’s psychological health regulations start
              </p>
            </div>
            <div className="lights-17">
              <div className="display" style={{ fontSize: 23 }}>
                2 October 2026
              </div>
              <p style={{ margin: '8px 0 0', color: '#D6CDE2', lineHeight: 1.5 }}>
                The People at Work survey goes offline
              </p>
            </div>
            <div className="lights-27">
              <div className="display" style={{ fontSize: 23 }}>
                Now
              </div>
              <p style={{ margin: '8px 0 0', color: '#D6CDE2', lineHeight: 1.5 }}>
                Employers still have to manage the risks
              </p>
            </div>
          </div>
        </Figure>
        <PauseButton />
      </section>
      <div id="duties" />
      <section className="tint">
        <div className="wrap band">
          <div className="split-5-7">
            <div>
              <svg
                viewBox="0 0 300 300"
                width="100%"
                style={{ maxWidth: 320, display: 'block', margin: '0 auto' }}
                aria-hidden="true"
              >
                <circle
                  cx="150"
                  cy="150"
                  r="112"
                  fill="none"
                  stroke="rgba(201,169,255,.22)"
                  strokeWidth="14"
                />
                <g className="ring-turn">
                  <circle
                    cx="150"
                    cy="150"
                    r="112"
                    fill="none"
                    stroke="#863BFF"
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray="150 554"
                  />
                  <circle cx="150" cy="38" r="0" />
                </g>
                <circle cx="150" cy="38" r="27" fill="#171024" stroke="#C9A9FF" strokeWidth="2.5" />
                <text
                  x="150"
                  y="46"
                  textAnchor="middle"
                  fontFamily="Funnel Display,sans-serif"
                  fontWeight="600"
                  fontSize="24"
                  fill="#fff"
                >
                  1
                </text>
                <circle
                  cx="262"
                  cy="150"
                  r="27"
                  fill="#171024"
                  stroke="#C9A9FF"
                  strokeWidth="2.5"
                />
                <text
                  x="262"
                  y="158"
                  textAnchor="middle"
                  fontFamily="Funnel Display,sans-serif"
                  fontWeight="600"
                  fontSize="24"
                  fill="#fff"
                >
                  2
                </text>
                <circle
                  cx="150"
                  cy="262"
                  r="27"
                  fill="#171024"
                  stroke="#C9A9FF"
                  strokeWidth="2.5"
                />
                <text
                  x="150"
                  y="270"
                  textAnchor="middle"
                  fontFamily="Funnel Display,sans-serif"
                  fontWeight="600"
                  fontSize="24"
                  fill="#fff"
                >
                  3
                </text>
                <circle cx="38" cy="150" r="27" fill="#171024" stroke="#C9A9FF" strokeWidth="2.5" />
                <text
                  x="38"
                  y="158"
                  textAnchor="middle"
                  fontFamily="Funnel Display,sans-serif"
                  fontWeight="600"
                  fontSize="24"
                  fill="#fff"
                >
                  4
                </text>
              </svg>
            </div>
            <div className="stack">
              <h2 className="display size-l">What employers still have to do</h2>
              <p className="copy">
                Safe Work Australia says a business{' '}
                <a
                  href="https://www.safeworkaustralia.gov.au/safety-topic/managing-health-and-safety/mental-health/psychosocial-hazards"
                  style={{
                    color: '#E4DDEE',
                    textDecoration: 'underline',
                    textUnderlineOffset: 4,
                    textDecorationColor: '#863BFF',
                  }}
                >
                  must eliminate psychosocial risks
                </a>
                , or minimise them so far as is reasonably practicable. Victoria has{' '}
                <a
                  href="https://www.worksafe.vic.gov.au/psychological-health-regulations-frequently-asked-questions"
                  style={{
                    color: '#E4DDEE',
                    textDecoration: 'underline',
                    textUnderlineOffset: 4,
                    textDecorationColor: '#863BFF',
                  }}
                >
                  its own regulations
                </a>
                . WorkSafe ACT says{' '}
                <a
                  href="https://www.worksafe.act.gov.au/health-and-safety-portal/safety-topics/mental-health/people-at-work-a-psychosocial-risk-assessment-tool"
                  style={{
                    color: '#E4DDEE',
                    textDecoration: 'underline',
                    textUnderlineOffset: 4,
                    textDecorationColor: '#863BFF',
                  }}
                >
                  the survey closing doesn’t change what’s required
                </a>{' '}
                there, which comes down to four steps.
              </p>
              <ol style={{ listStyle: 'none', margin: 0, padding: 0, width: '100%', fontSize: 18 }}>
                <li
                  style={{
                    padding: '16px 0',
                    borderTop: '1px solid rgba(201,169,255,.18)',
                    display: 'flex',
                    gap: 16,
                  }}
                >
                  <span className="display" style={{ fontSize: 24, color: '#A876FF' }}>
                    1
                  </span>
                  <span>
                    <strong style={{ fontWeight: 600 }}>Identify</strong>
                    <span style={{ display: 'block', color: '#BDB3CC', marginTop: 2 }}>
                      Find the psychosocial hazards.
                    </span>
                  </span>
                </li>
                <li
                  style={{
                    padding: '16px 0',
                    borderTop: '1px solid rgba(201,169,255,.18)',
                    display: 'flex',
                    gap: 16,
                  }}
                >
                  <span className="display" style={{ fontSize: 24, color: '#A876FF' }}>
                    2
                  </span>
                  <span>
                    <strong style={{ fontWeight: 600 }}>Assess</strong>
                    <span style={{ display: 'block', color: '#BDB3CC', marginTop: 2 }}>
                      Work out the risks.
                    </span>
                  </span>
                </li>
                <li
                  style={{
                    padding: '16px 0',
                    borderTop: '1px solid rgba(201,169,255,.18)',
                    display: 'flex',
                    gap: 16,
                  }}
                >
                  <span className="display" style={{ fontSize: 24, color: '#A876FF' }}>
                    3
                  </span>
                  <span>
                    <strong style={{ fontWeight: 600 }}>Control</strong>
                    <span style={{ display: 'block', color: '#BDB3CC', marginTop: 2 }}>
                      Put control measures in place.
                    </span>
                  </span>
                </li>
                <li
                  style={{
                    padding: '16px 0',
                    borderTop: '1px solid rgba(201,169,255,.18)',
                    display: 'flex',
                    gap: 16,
                  }}
                >
                  <span className="display" style={{ fontSize: 24, color: '#A876FF' }}>
                    4
                  </span>
                  <span>
                    <strong style={{ fontWeight: 600 }}>Review</strong>
                    <span style={{ display: 'block', color: '#BDB3CC', marginTop: 2 }}>
                      Check how well they’re working.
                    </span>
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <div id="options" />
      <section>
        <div className="wrap band">
          <h2 className="display size-l" style={{ maxWidth: '22ch', marginBottom: 22 }}>
            Alternatives to the People at Work survey
          </h2>
          <p className="copy">
            From the lists kept by{' '}
            <a
              href="https://www.comcare.gov.au/safe-healthy-work/mentally-healthy-workplaces/mental-health-initiatives/people-at-work"
              style={{
                color: '#E4DDEE',
                textDecoration: 'underline',
                textUnderlineOffset: 4,
                textDecorationColor: '#863BFF',
              }}
            >
              Comcare
            </a>{' '}
            and{' '}
            <a
              href="https://www.worksafe.act.gov.au/health-and-safety-portal/safety-topics/mental-health/people-at-work-a-psychosocial-risk-assessment-tool"
              style={{
                color: '#E4DDEE',
                textDecoration: 'underline',
                textUnderlineOffset: 4,
                textDecorationColor: '#863BFF',
              }}
            >
              WorkSafe ACT
            </a>
            .
          </p>
          <div style={{ marginTop: 52 }}>
            <div>
              <table
                className="compare"
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  fontSize: 17,
                  lineHeight: 1.55,
                }}
              >
                <thead>
                  <tr>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    >
                      Tool
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    >
                      What it is
                    </th>
                    <th
                      scope="col"
                      style={{
                        textAlign: 'left',
                        fontWeight: 500,
                        color: '#BDB3CC',
                        padding: '0 24px 16px 0',
                      }}
                    >
                      Good to know
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      COPSOQ III
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      An international survey. The short version has about 25 to 30 questions.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Free, with no platform. Covers up to 12 of the 17 hazards in the Commonwealth
                      code.
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      PSC-12 or PSC-4
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      12 or 4 questions on how seriously management takes mental health.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Two to three minutes. Doesn’t measure specific hazards, needs permission and
                      may have a fee.
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      APHIRM
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      La Trobe University’s toolkit for physical and psychosocial hazards.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Comcare says it’s mainly about reducing muscle and joint injuries.
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      PHReD-T
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      A tool for redesigning work to deal with psychosocial hazards.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      On WorkSafe ACT’s list, but not in Comcare’s comparison.
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      WorkSafe Queensland’s template
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      A risk assessment template.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      Made by a regulator. Comcare lists it too.
                    </td>
                  </tr>
                  <tr
                    style={{ borderTop: '1px solid rgba(201,169,255,.18)', verticalAlign: 'top' }}
                  >
                    <th
                      scope="row"
                      style={{
                        textAlign: 'left',
                        fontWeight: 600,
                        padding: '20px 24px 20px 0',
                        width: '23%',
                      }}
                    >
                      ADDRESS
                    </th>
                    <td
                      data-l="What it is"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      A model for the Australian Public Service.
                    </td>
                    <td
                      data-l="Good to know"
                      style={{ padding: '20px 24px 20px 0', color: '#D6CDE2' }}
                    >
                      APS agencies with at least 20 staff only.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="tint">
        <div className="wrap band split-5-7">
          <div className="stack">
            <h2 className="display size-l">Where Advanta HR fits</h2>
            <p className="copy">
              A few short questions between the big assessments, so you see a team under strain
              sooner. It isn’t a like-for-like replacement, and it’s launching soon.
            </p>
            <MoreLink href="/advanta-hr">See Advanta HR</MoreLink>
          </div>
          <Figure>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 26,
              }}
            >
              <span style={{ fontWeight: 600, fontSize: 18 }}>A year of checking in</span>
              <span className="caption">Illustration</span>
            </div>
            <div
              style={{ display: 'flex', alignItems: 'flex-end', gap: '1.6%', height: 150 }}
              aria-hidden="true"
            >
              <span style={{ flex: 1.6, height: 140, borderRadius: 8, background: '#863BFF' }} />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '0.3s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '0.6s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '0.9s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '1.2s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '1.5s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '1.8s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '2.1s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '2.4s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '2.7s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '3.0s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '3.3s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '3.6s',
                }}
              />
              <span
                className="beat"
                style={{
                  flex: 1,
                  height: 44,
                  borderRadius: 6,
                  background: '#47BFFF',
                  animationDelay: '3.9s',
                }}
              />
              <span style={{ flex: 1.6, height: 140, borderRadius: 8, background: '#863BFF' }} />
            </div>
            <div
              style={{ display: 'flex', gap: 26, flexWrap: 'wrap', marginTop: 22, fontSize: 16 }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, background: '#863BFF' }} />
                Full risk assessment
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <span style={{ width: 14, height: 14, borderRadius: 4, background: '#47BFFF' }} />
                Short Advanta pulse
              </span>
            </div>
          </Figure>
        </div>
      </section>
      <Questions title="Questions about the People at Work survey" plain>
        <Question q="Is the survey still available?" open>
          No. It{' '}
          <a
            href="https://www.peopleatwork.gov.au/"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            closed on 2 October 2026
          </a>
          , though its guides are still online.
        </Question>
        <Question q="Can I still get my old reports?">
          The platform is closed and WorkSafe ACT said{' '}
          <a
            href="https://www.worksafe.act.gov.au/health-and-safety-portal/safety-topics/mental-health/people-at-work-a-psychosocial-risk-assessment-tool"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            remaining data would be removed
          </a>
          . Check whether someone saved a copy.
        </Question>
        <Question q="Is there an official replacement?">
          We couldn’t find a single national one. Comcare and WorkSafe ACT each list several tools.
        </Question>
        <Question q="Is a survey enough?">
          No. Comcare calls assessment tools{' '}
          <a
            href="https://www.comcare.gov.au/safe-healthy-work/mentally-healthy-workplaces/mental-health-initiatives/people-at-work"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            a first step
          </a>
          . It also lists talking with workers, acting on the findings and keeping an eye on
          progress.
        </Question>
        <Question q="Is this legal advice?">
          No. It’s a summary of what the regulators have published, and nobody qualified in
          workplace safety has reviewed it. Check with your regulator, such as{' '}
          <a
            href="https://www.worksafe.vic.gov.au/psychological-health"
            style={{
              color: '#E4DDEE',
              textDecoration: 'underline',
              textUnderlineOffset: 4,
              textDecorationColor: '#863BFF',
            }}
          >
            WorkSafe Victoria
          </a>
          , or a qualified adviser.
        </Question>
      </Questions>
      <Talk
        title="Hear when Advanta HR launches"
        text="Join the waitlist and we’ll email you before it opens."
      >
        <Button href="/advanta-hr">Join the waitlist</Button>
      </Talk>
    </SitePage>
  )
}
