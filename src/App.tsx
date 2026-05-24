import { useState } from 'react'
import { C } from './data/colors'
import type { Screen, PlannerState } from './types'
import {
  Home, Create, Friends, PlanDetail, ConfirmDate, PickVenues,
  DateLocked, VenuesSent, ConfirmVenue, AllDone,
  GuestRespond, GuestVenueVote, ActivityVote,
} from './screens'

export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [plannerState, setPlannerState] = useState<PlannerState>('waiting')

  const go = (s: Screen) => setScreen(s)

  const screenProps = { go, setPlannerState }

  const renderScreen = () => {
    switch (screen) {
      case 'home':          return <Home go={go} plannerState={plannerState} />
      case 'create':        return <Create go={go} />
      case 'friends':       return <Friends go={go} />
      case 'planDetail':    return <PlanDetail {...screenProps} />
      case 'confirmDate':   return <ConfirmDate {...screenProps} />
      case 'dateLocked':    return <DateLocked go={go} />
      case 'pickVenues':    return <PickVenues {...screenProps} />
      case 'venuesSent':    return <VenuesSent go={go} />
      case 'confirmVenue':  return <ConfirmVenue {...screenProps} />
      case 'allDone':       return <AllDone go={go} />
      case 'guestRespond':  return <GuestRespond go={go} />
      case 'guestVenueVote':return <GuestVenueVote go={go} />
      case 'actVote':       return <ActivityVote go={go} />
    }
  }

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      minHeight: '100vh', background: '#E8E2D9', padding: '16px', boxSizing: 'border-box',
    }}>
      <div style={{
        width: '100%', maxWidth: 390,
        background: C.warm, borderRadius: 36, overflow: 'hidden',
        boxShadow: '0 32px 64px rgba(26,22,18,.25)', display: 'flex',
        flexDirection: 'column', minHeight: 700,
      }}>
        {/* Status bar */}
        <div style={{
          height: 44, background: C.warm,
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          padding: '0 24px 7px', fontSize: 11, fontWeight: 600, color: C.ink,
          flexShrink: 0, position: 'relative',
        }}>
          <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: 110, height: 28, background: C.ink, borderRadius: '0 0 16px 16px' }} />
          <span>9:41</span>
          <span style={{ letterSpacing: 2 }}>●●●</span>
        </div>
        {renderScreen()}
      </div>
    </div>
  )
}
