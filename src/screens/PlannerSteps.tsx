import { C } from '../data/colors'
import { FRIENDS } from '../data'
import { Nav, Scroll, Tabs, Btn } from '../components'
import type { Screen, PlannerState } from '../types'

interface GoProps { go: (s: Screen) => void }
interface PlannerProps extends GoProps { setPlannerState: (s: PlannerState) => void }

export function DateLocked({ go }: GoProps) {
  return (
    <>
      <Nav title="Date confirmed!" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '24px 20px 0', textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, background: 'linear-gradient(135deg,#7B9E87,#5A8A70)', borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 18px' }}>🎉</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Date locked in!</div>
          <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.5, marginBottom: 24 }}>Saturday, Mar 1 · 9–11 AM<br />Everyone's been notified.</div>
          {[{ f: FRIENDS[0], msg: 'Woohoo! 🎉' }, { f: FRIENDS[1], msg: "Can't wait!" }, { f: FRIENDS[2], msg: 'Notified ✓' }].map(({ f, msg }) => (
            <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 13px', background: 'white', borderRadius: 11, border: `1px solid ${C.border}`, marginBottom: 7, textAlign: 'left' }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'white' }}>{f.init}</div>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: C.ink }}>{f.name}</span>
              <span style={{ fontSize: 11, color: C.sage, fontWeight: 500 }}>{msg}</span>
            </div>
          ))}
        </div>
        <div style={{ margin: '20px 20px 0', background: 'linear-gradient(135deg,#1A1612,#2D2926)', borderRadius: 16, padding: '18px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginBottom: 8 }}>Next step</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 17, fontWeight: 700, color: 'white', marginBottom: 6 }}>Now pick where to meet</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,.6)', marginBottom: 14, lineHeight: 1.5 }}>Add 2–3 spots and let the group vote on their favourite.</div>
          <Btn onClick={() => go('pickVenues')} color={C.terra}>Choose venues to send →</Btn>
        </div>
        <div style={{ height: 28 }} />
      </Scroll>
      <Tabs go={go} active="home" />
    </>
  )
}

export function VenuesSent({ go }: GoProps) {
  return (
    <>
      <Nav title="Venues sent!" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '24px 20px 0', textAlign: 'center' }}>
          <div style={{ width: 80, height: 80, background: C.ink, borderRadius: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 18px' }}>📨</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 24, fontWeight: 700, color: C.ink, marginBottom: 8 }}>Venues sent!</div>
          <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.5, marginBottom: 24 }}>Your crew can now vote on where to meet.</div>
        </div>
        <div style={{ padding: '0 20px' }}>
          {FRIENDS.slice(0, 3).map(f => (
            <div key={f.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 13px', background: 'white', borderRadius: 11, border: `1px solid ${C.border}`, marginBottom: 7 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, color: 'white' }}>{f.init}</div>
              <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: C.ink }}>{f.name}</span>
              <span style={{ fontSize: 11, color: C.sage, fontWeight: 500 }}>Notified ✓</span>
            </div>
          ))}
          <div style={{ marginTop: 14, background: C.cream, borderRadius: 13, padding: '12px 14px', marginBottom: 14 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: C.charcoal, marginBottom: 4 }}>⏱ What happens next</div>
            <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
              1. Friends vote on their favourite spots<br />
              2. You'll be notified when everyone's voted<br />
              3. You confirm the winner
            </div>
          </div>
          <Btn onClick={() => go('home')}>Back to home</Btn>
          <Btn outline onClick={() => go('guestVenueVote')}>→ Preview: how friends see this</Btn>
        </div>
        <div style={{ height: 28 }} />
      </Scroll>
    </>
  )
}

export function ConfirmVenue({ go, setPlannerState }: PlannerProps) {
  const RESULTS = [
    { id: 0, emoji: '☕', name: 'Blue Bottle Coffee', meta: 'Hayes Valley · 0.3 mi', yes: 3, no: 0, pct: 100, winner: true },
    { id: 1, emoji: '☕', name: 'Sightglass Coffee',  meta: 'SoMa · 0.8 mi',         yes: 2, no: 1, pct: 67,  winner: false },
    { id: 3, emoji: '🫖', name: 'Verve Coffee',       meta: 'Downtown · 1.1 mi',     yes: 1, no: 2, pct: 33,  winner: false },
  ]
  return (
    <>
      <Nav title="Venue results" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.sage, marginBottom: 6 }}>Step 4 of 4 · ☕ Coffee catch-up</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 22, fontWeight: 700, color: C.ink, lineHeight: 1.2, marginBottom: 4 }}>The votes<br />are in! 🗳️</div>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 18 }}>Here's what everyone picked</div>
        </div>
        <div style={{ padding: '0 20px' }}>
          {RESULTS.map(r => (
            <div key={r.id} style={{ background: 'white', borderRadius: 14, border: `2px solid ${r.winner ? C.terra : C.border}`, marginBottom: 10, overflow: 'hidden' }}>
              {r.winner && (
                <div style={{ background: 'linear-gradient(90deg,#C9684B,#A0522D)', padding: '5px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 12 }}>🏆</span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'white' }}>WINNER — voted by everyone</span>
                </div>
              )}
              <div style={{ padding: '12px 14px 8px', display: 'flex', gap: 10 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{r.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 14, fontWeight: 700, color: C.ink, marginBottom: 2 }}>{r.name}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 6 }}>{r.meta}</div>
                  <div style={{ height: 5, background: C.border, borderRadius: 3, overflow: 'hidden', marginBottom: 4 }}>
                    <div style={{ height: '100%', background: r.winner ? C.terra : r.pct > 50 ? C.sage : C.red, borderRadius: 3, width: `${r.pct}%` }} />
                  </div>
                  <div style={{ fontSize: 10, color: C.muted }}>{r.yes} of 3 voted yes</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ padding: '4px 20px 28px' }}>
          <Btn color={C.terra} onClick={() => { setPlannerState('done'); go('allDone') }}>🎯 Confirm Blue Bottle Coffee!</Btn>
          <Btn outline onClick={() => go('home')}>Pick a different spot</Btn>
        </div>
      </Scroll>
    </>
  )
}

export function AllDone({ go }: GoProps) {
  return (
    <>
      <Nav title="All set!" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '28px 20px 0', textAlign: 'center' }}>
          <div style={{ width: 88, height: 88, background: 'linear-gradient(135deg,#C9684B,#A0522D)', borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, margin: '0 auto 20px' }}>🎊</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: 700, color: C.ink, marginBottom: 8 }}>You're all set!</div>
          <div style={{ fontSize: 14, color: C.muted, lineHeight: 1.6, marginBottom: 24 }}>
            Saturday, Mar 1 · 9–11 AM<br />
            <strong style={{ color: C.ink }}>Blue Bottle Coffee</strong><br />
            Hayes Valley · All 3 friends confirmed
          </div>
        </div>
        <div style={{ margin: '0 20px 12px', background: C.ink, borderRadius: 16, padding: '16px' }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,.4)', marginBottom: 10 }}>Plan summary</div>
          {[['☕', 'Activity', 'Coffee catch-up'], ['📅', 'Date', 'Saturday, Mar 1'], ['🕐', 'Time', '9:00 – 11:00 AM'], ['📍', 'Venue', 'Blue Bottle Coffee, Hayes Valley'], ['👥', 'Who', 'Morgan, Riley, Parker']].map(([e, k, v]) => (
            <div key={k} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 9 }}>
              <span style={{ fontSize: 14, flexShrink: 0 }}>{e}</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,.4)', width: 50, flexShrink: 0 }}>{k}</span>
              <span style={{ fontSize: 12, fontWeight: 500, color: 'white' }}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{ padding: '0 20px 28px' }}>
          <Btn color={C.terra}>📲 Share calendar invite</Btn>
          <Btn onClick={() => go('home')} outline>Back to home</Btn>
        </div>
      </Scroll>
    </>
  )
}
