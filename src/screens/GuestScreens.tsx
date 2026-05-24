import { useState } from 'react'
import { C } from '../data/colors'
import { Nav, Scroll, Tabs, Btn, VoteCard, YesNo, FromBadge, DoneBox, T1 } from '../components'
import type { Screen, VoteValue } from '../types'

interface GoProps { go: (s: Screen) => void }

type VoteMap = Record<number, VoteValue>

const RESPOND_SLOTS = [
  { day: 'Saturday, Mar 1', time: '10:00 AM – 12:00 PM', icon: '🌅' },
  { day: 'Sunday, Mar 2',   time: '11:00 AM – 1:00 PM',  icon: '☀️' },
  { day: 'Sunday, Mar 2',   time: '1:00 PM – 3:00 PM',   icon: '🌤' },
]

const VENUE_SPOTS = [
  { emoji: '☕', name: 'Blue Bottle Coffee', detail: '315 Linden St · Hayes Valley', tags: ['🎁 15% off with Letz', 'Most popular'] },
  { emoji: '☕', name: 'Sightglass Coffee',  detail: '270 7th St · SoMa',            tags: ['☕ Free pastry', 'Great vibe'] },
  { emoji: '🫖', name: 'Verve Coffee',       detail: '580 Market St · Downtown',      tags: ['🎉 Buy 3 get 1 free', 'Spacious'] },
]

const ACTIVITY_OPTS = [
  { emoji: '☕', title: 'Coffee', desc: 'Grab a coffee and catch up' },
  { emoji: '🍜', title: 'Dinner', desc: 'Sit down for a proper meal' },
  { emoji: '🥾', title: 'Hike',   desc: 'Get outside and explore' },
  { emoji: '🎬', title: 'Movie',  desc: 'Something showing nearby' },
]

export function GuestRespond({ go }: GoProps) {
  const [votes, setVotes] = useState<VoteMap>({})
  const [done, setDone] = useState(false)

  return (
    <>
      <Nav title="You're invited!" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <FromBadge init="A" color={C.terra} name="Alex" />
          <T1>Coffee<br />catch-up?</T1>
          <div style={{ fontSize: 13, color: C.muted, marginBottom: 18 }}>☕ Pick what works for you</div>
        </div>
        <div style={{ padding: '0 20px', opacity: done ? 0.5 : 1, pointerEvents: done ? 'none' : 'auto' }}>
          {RESPOND_SLOTS.map((s, i) => (
            <VoteCard key={i} vote={votes[i]}>
              <div style={{ padding: '13px 15px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 15, fontWeight: 600, color: C.ink }}>{s.day}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{s.time}</div>
                </div>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
              </div>
              <YesNo
                onYes={() => setVotes({ ...votes, [i]: votes[i] === 'yes' ? undefined : 'yes' })}
                onNo={() => setVotes({ ...votes, [i]: votes[i] === 'no' ? undefined : 'no' })}
                yesActive={votes[i] === 'yes'} noActive={votes[i] === 'no'}
              />
            </VoteCard>
          ))}
        </div>
        {done && <DoneBox emoji="🙌" title="You're in!" sub="Alex will confirm the date once everyone responds." />}
        <div style={{ height: 18 }} />
      </Scroll>
      {!done && (
        <div style={{ padding: '12px 20px 4px', flexShrink: 0 }}>
          <Btn color={C.terra} onClick={() => setDone(true)}>Submit my availability</Btn>
        </div>
      )}
      <Tabs go={go} active="home" />
    </>
  )
}

export function GuestVenueVote({ go }: GoProps) {
  const [votes, setVotes] = useState<VoteMap>({})
  const [done, setDone] = useState(false)

  return (
    <>
      <Nav title="Vote on a spot" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <FromBadge init="A" color={C.terra} name="Alex" />
          <T1>Where should<br />we meet?</T1>
          <div style={{ display: 'flex', gap: 5, marginBottom: 12, flexWrap: 'wrap' }}>
            {['☕ Coffee', '📅 Sat Mar 1', '🕐 9–11 AM'].map(t => (
              <span key={t} style={{ background: C.cream, borderRadius: 20, padding: '3px 9px', fontSize: 10, fontWeight: 500, color: C.charcoal }}>{t}</span>
            ))}
          </div>
        </div>
        <div style={{ padding: '0 20px', opacity: done ? 0.5 : 1, pointerEvents: done ? 'none' : 'auto' }}>
          {VENUE_SPOTS.map((s, i) => (
            <VoteCard key={i} vote={votes[i]}>
              <div style={{ padding: '13px 15px 10px', display: 'flex', gap: 12 }}>
                <span style={{ fontSize: 28, lineHeight: 1 }}>{s.emoji}</span>
                <div>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 2 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: C.muted, marginBottom: 5 }}>{s.detail}</div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {s.tags.map(t => <span key={t} style={{ fontSize: 9, fontWeight: 600, padding: '2px 6px', borderRadius: 8, background: C.cream, color: C.charcoal }}>{t}</span>)}
                  </div>
                </div>
              </div>
              <YesNo
                onYes={() => setVotes({ ...votes, [i]: votes[i] === 'yes' ? undefined : 'yes' })}
                onNo={() => setVotes({ ...votes, [i]: votes[i] === 'no' ? undefined : 'no' })}
                yesActive={votes[i] === 'yes'} noActive={votes[i] === 'no'}
              />
            </VoteCard>
          ))}
        </div>
        {done && <DoneBox emoji="📍" title="Vote received!" sub="Alex will lock in the spot once everyone weighs in." />}
        <div style={{ height: 18 }} />
      </Scroll>
      {!done && (
        <div style={{ padding: '12px 20px 4px', flexShrink: 0 }}>
          <Btn color={C.terra} onClick={() => setDone(true)}>Submit my vote</Btn>
        </div>
      )}
      <Tabs go={go} active="home" />
    </>
  )
}

export function ActivityVote({ go }: GoProps) {
  const [votes, setVotes] = useState<VoteMap>({})
  const [done, setDone] = useState(false)

  return (
    <>
      <Nav title="What's your vibe?" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '12px 20px 16px' }}>
          <FromBadge init="S" color={C.sage} name="Sam" />
          <T1>What should<br />we all do?</T1>
          <div style={{ fontSize: 12, color: C.muted, marginTop: 4, marginBottom: 10 }}>This weekend · Vote on your faves</div>
          <div style={{ display: 'flex', gap: 5 }}>
            <span style={{ background: C.cream, borderRadius: 20, padding: '3px 9px', fontSize: 10, fontWeight: 600, color: C.charcoal }}>👥 Sam, Morgan + 2 more</span>
            <span style={{ background: '#DCF0E4', borderRadius: 20, padding: '3px 9px', fontSize: 10, fontWeight: 600, color: '#2A7A4A' }}>2 voted</span>
          </div>
        </div>
        <div style={{ padding: '0 20px', opacity: done ? 0.5 : 1, pointerEvents: done ? 'none' : 'auto' }}>
          {ACTIVITY_OPTS.map((o, i) => (
            <VoteCard key={i} vote={votes[i]}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21 }}>{o.emoji}</div>
                <div>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: 14, fontWeight: 600, color: C.ink, marginBottom: 1 }}>{o.title}</div>
                  <div style={{ fontSize: 11, color: C.muted }}>{o.desc}</div>
                </div>
              </div>
              <YesNo
                onYes={() => setVotes({ ...votes, [i]: votes[i] === 'yes' ? undefined : 'yes' })}
                onNo={() => setVotes({ ...votes, [i]: votes[i] === 'no' ? undefined : 'no' })}
                yesActive={votes[i] === 'yes'} noActive={votes[i] === 'no'}
                yesLabel="✓ I'm in" noLabel="✕ Nah"
              />
            </VoteCard>
          ))}
        </div>
        {done && <DoneBox emoji="🗳️" title="Vote in!" sub="Sam will see the results and lock in an activity." />}
        <div style={{ height: 18 }} />
      </Scroll>
      {!done && (
        <div style={{ padding: '12px 20px 4px', flexShrink: 0 }}>
          <Btn color={C.terra} onClick={() => setDone(true)}>Submit my votes</Btn>
        </div>
      )}
      <Tabs go={go} active="home" />
    </>
  )
}
