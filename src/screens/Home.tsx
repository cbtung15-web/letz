import { C } from '../data/colors'
import { FRIENDS } from '../data'
import { Nav, Tabs, Scroll, Avatar, ActionBanner } from '../components'
import type { Screen, PlannerState } from '../types'

interface HomeProps {
  go: (s: Screen) => void
  plannerState: PlannerState
}

export function Home({ go, plannerState }: HomeProps) {
  const allResponded = plannerState === 'all_responded'
  const dateConfirmed = plannerState === 'date_confirmed'
  const venueVoted = plannerState === 'venue_voted'

  const planPill = allResponded ? '✅ All responded'
    : dateConfirmed ? '📅 Date confirmed'
    : venueVoted ? '🗳️ Votes in'
    : '⏳ Waiting'
  const planPillBg = (allResponded || dateConfirmed || venueVoted) ? '#DCF0E4' : C.goldLight
  const planPillC  = (allResponded || dateConfirmed || venueVoted) ? '#2A7A4A' : '#8B6B1A'

  return (
    <>
      <Nav
        title={
          <span style={{ fontFamily: 'Georgia, serif', fontSize: 24, fontWeight: 700, color: C.ink }}>
            Letz<span style={{ color: C.terra }}>.</span>
          </span>
        }
        right={
          <button
            onClick={() => go('create')}
            style={{
              width: 36, height: 36, borderRadius: '50%', border: 'none',
              background: C.ink, color: 'white', cursor: 'pointer', fontSize: 18,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >＋</button>
        }
      />
      <Scroll>
        <div style={{ padding: '12px 20px 14px' }}>
          <div style={{ fontSize: 11, color: C.muted }}>Good afternoon,</div>
          <div style={{ fontFamily: 'Georgia, serif', fontSize: 20, fontWeight: 600, color: C.ink }}>Alex 👋</div>
        </div>

        {allResponded && (
          <ActionBanner emoji="🗓️" title="Everyone's responded!" sub="Morgan & Riley are free Sat morning."
            cta="Confirm the date →" badge="Action needed" onClick={() => go('confirmDate')} />
        )}
        {dateConfirmed && (
          <ActionBanner emoji="📍" title="Date locked in — now pick spots" sub="Sat Mar 1 · 9 AM confirmed."
            cta="Choose venues to send →" badge="Next step" color="#2A4A3A" onClick={() => go('pickVenues')} />
        )}
        {venueVoted && (
          <ActionBanner emoji="🏆" title="Venue votes are in!" sub="Blue Bottle is the winner. Confirm it?"
            cta="Lock in the venue →" badge="Ready to confirm" color="#4A2A1A" onClick={() => go('confirmVenue')} />
        )}

        {!allResponded && !dateConfirmed && !venueVoted && (
          <div
            onClick={() => go('planDetail')}
            style={{
              margin: '0 20px 10px', background: 'white', borderRadius: 16,
              border: `2px solid ${C.goldLight}`, padding: '13px 15px',
              display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer',
            }}
          >
            <div style={{ width: 40, height: 40, borderRadius: 12, background: C.goldLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, flexShrink: 0 }}>💬</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 1 }}>Morgan just responded</div>
              <div style={{ fontSize: 11, color: C.muted }}>Coffee catch-up · 1 of 3 replied</div>
            </div>
            <span style={{ color: C.muted, fontSize: 17 }}>›</span>
          </div>
        )}

        <div
          onClick={() => go('actVote')}
          style={{
            margin: '0 20px 10px', background: 'white', borderRadius: 16,
            border: `2px solid ${C.gold}`, padding: '13px 15px',
            display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer',
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 12, background: C.goldLight, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, flexShrink: 0 }}>🤷</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 13, fontWeight: 600, color: C.ink, marginBottom: 1 }}>Sam wants to hang!</div>
            <div style={{ fontSize: 11, color: C.muted }}>Vote on what to do · 2 voted so far</div>
          </div>
          <span style={{ color: C.muted, fontSize: 17 }}>›</span>
        </div>

        <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, padding: '4px 20px 8px' }}>
          Your plans
        </div>

        {/* Coffee plan */}
        <div onClick={() => go('planDetail')} style={{ margin: '0 20px 10px', background: 'white', borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}`, cursor: 'pointer' }}>
          <div style={{ height: 4, background: C.terra }} />
          <div style={{ padding: '12px 14px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: C.charcoal, background: C.cream, padding: '3px 8px', borderRadius: 20 }}>☕ Coffee</span>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 20, background: planPillBg, color: planPillC }}>{planPill}</span>
            </div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 600, color: C.ink, marginBottom: 2 }}>Catching up with the crew</div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>📅 Sat Mar 1 or Sun Mar 2</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex' }}>{[0, 1, 2].map(id => <Avatar key={id} init={FRIENDS[id].init} color={FRIENDS[id].color} />)}</div>
              <span style={{ fontSize: 10, color: C.muted }}>2 of 3 responded</span>
            </div>
          </div>
        </div>

        {/* Hike plan */}
        <div style={{ margin: '0 20px 10px', background: 'white', borderRadius: 16, overflow: 'hidden', border: `1px solid ${C.border}` }}>
          <div style={{ height: 4, background: C.sage }} />
          <div style={{ padding: '12px 14px 14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: C.charcoal, background: C.cream, padding: '3px 8px', borderRadius: 20 }}>🥾 Hiking</span>
              <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 20, background: '#DCF0E4', color: '#2A7A4A' }}>✓ Confirmed</span>
            </div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: 16, fontWeight: 600, color: C.ink, marginBottom: 2 }}>Runyon Canyon with Sam & Kai</div>
            <div style={{ fontSize: 11, color: C.muted, marginBottom: 10 }}>📅 Sunday Mar 2 · 8:00 AM</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex' }}>{[3, 4].map(id => <Avatar key={id} init={FRIENDS[id].init} color={FRIENDS[id].color} />)}</div>
              <span style={{ fontSize: 10, color: C.muted }}>Everyone's in 🎉</span>
            </div>
          </div>
        </div>

        <div style={{ height: 16 }} />
      </Scroll>
      <Tabs go={go} active="home" />
    </>
  )
}
