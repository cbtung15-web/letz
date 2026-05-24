import { useState } from 'react'
import { C } from '../data/colors'
import { FRIENDS, ACTIVITIES, TIMESLOTS } from '../data'
import { Nav, Scroll, Btn, ProgressDots, T1, T2, ActTile, SlotRow, FriendRow } from '../components'
import type { Screen } from '../types'

interface CreateProps {
  go: (s: Screen) => void
}

type Mode = 'plan' | 'group'

function tog<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]
}

export function Create({ go }: CreateProps) {
  const [mode, setMode] = useState<Mode>('plan')
  const [step, setStep] = useState(1)
  const [actSel, setActSel] = useState(0)
  const [slots, setSlots] = useState([0, 1])
  const [pFriends, setPFriends] = useState([0, 1, 2])
  const [gFriends, setGFriends] = useState([0, 1])
  const [gActs, setGActs] = useState([0, 1])

  const switchMode = (m: Mode) => { setMode(m); setStep(1) }

  return (
    <>
      <Nav title="New Letz" onBack={() => go('home')} />
      <Scroll>
        <div style={{ padding: '14px 20px 28px' }}>
          <T1>New Letz</T1>
          <T2>How do you want to start?</T2>

          {/* Mode selector */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9, marginBottom: 22 }}>
            {([['plan', '📋', 'I have a plan', 'Pick activity, invite friends'],
               ['group', '🤷', 'Group decides', 'Invite first, vote together']] as const).map(([m, e, t, d]) => (
              <div
                key={m}
                onClick={() => switchMode(m)}
                style={{
                  borderRadius: 16,
                  border: `2px solid ${mode === m ? C.ink : C.border}`,
                  background: mode === m ? C.ink : 'white',
                  padding: '16px 11px', cursor: 'pointer',
                  textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                }}
              >
                <span style={{ fontSize: 26 }}>{e}</span>
                <span style={{ fontFamily: 'Georgia, serif', fontSize: 12, fontWeight: 700, color: mode === m ? 'white' : C.ink, lineHeight: 1.2 }}>{t}</span>
                <span style={{ fontSize: 10, color: mode === m ? 'rgba(255,255,255,.5)' : C.muted, lineHeight: 1.4 }}>{d}</span>
              </div>
            ))}
          </div>

          {/* Plan flow */}
          {mode === 'plan' && (
            <>
              <ProgressDots total={3} current={step} />
              {step === 1 && (
                <>
                  <T1>What do you<br />want to do?</T1>
                  <T2>Pick a vibe</T2>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 18 }}>
                    {ACTIVITIES.map((a, i) => (
                      <ActTile key={i} activity={a} selected={actSel === i} onToggle={() => setActSel(i)} />
                    ))}
                    <ActTile activity={{ emoji: '✨', label: 'Other' }} selected={actSel === 8} onToggle={() => setActSel(8)} />
                  </div>
                  <Btn onClick={() => setStep(2)}>Next → Pick times</Btn>
                </>
              )}
              {step === 2 && (
                <>
                  <T1>When could<br />it happen?</T1>
                  <T2>Add options for friends to vote on</T2>
                  {TIMESLOTS.map((s, i) => (
                    <SlotRow key={i} slot={s} selected={slots.includes(i)} onToggle={() => setSlots(tog(slots, i))} />
                  ))}
                  <div style={{ height: 10 }} />
                  <Btn onClick={() => setStep(3)}>Next → Invite friends</Btn>
                  <Btn outline onClick={() => setStep(1)}>← Back</Btn>
                </>
              )}
              {step === 3 && (
                <>
                  <T1>Who's invited?</T1>
                  <T2>They'll vote on times, then venues</T2>
                  {FRIENDS.map(f => (
                    <FriendRow key={f.id} friend={f} selected={pFriends.includes(f.id)} onToggle={() => setPFriends(tog(pFriends, f.id))} />
                  ))}
                  <div style={{ height: 12 }} />
                  <Btn onClick={() => go('guestRespond')}>🚀 Send invites!</Btn>
                  <Btn outline onClick={() => setStep(2)}>← Back</Btn>
                </>
              )}
            </>
          )}

          {/* Group decides flow */}
          {mode === 'group' && (
            <>
              <ProgressDots total={2} current={step} />
              {step === 1 && (
                <>
                  <T1>Who do you<br />want to hang with?</T1>
                  <T2>Invite first — pick what to do together</T2>
                  {FRIENDS.map(f => (
                    <FriendRow key={f.id} friend={f} selected={gFriends.includes(f.id)} onToggle={() => setGFriends(tog(gFriends, f.id))} />
                  ))}
                  <div style={{ height: 12 }} />
                  <Btn onClick={() => setStep(2)} disabled={gFriends.length === 0}>Next → Pick activity options</Btn>
                </>
              )}
              {step === 2 && (
                <>
                  <T1>What's on<br />the table?</T1>
                  <T2>The group votes on what they're feeling</T2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 18 }}>
                    {ACTIVITIES.map((a, i) => (
                      <ActTile key={i} activity={a} selected={gActs.includes(i)} onToggle={() => setGActs(tog(gActs, i))} />
                    ))}
                  </div>
                  <Btn onClick={() => go('home')} disabled={gActs.length === 0}>🚀 Send to group to vote!</Btn>
                  <Btn outline onClick={() => setStep(1)}>← Back</Btn>
                </>
              )}
            </>
          )}
        </div>
      </Scroll>
    </>
  )
}
