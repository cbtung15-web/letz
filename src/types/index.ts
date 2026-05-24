export type Screen =
  | 'home'
  | 'create'
  | 'friends'
  | 'planDetail'
  | 'confirmDate'
  | 'dateLocked'
  | 'pickVenues'
  | 'venuesSent'
  | 'confirmVenue'
  | 'allDone'
  | 'guestRespond'
  | 'guestVenueVote'
  | 'actVote'

export type PlannerState =
  | 'waiting'
  | 'all_responded'
  | 'date_confirmed'
  | 'venue_voted'
  | 'done'

export type VoteValue = 'yes' | 'no' | undefined

export interface Friend {
  id: number
  name: string
  init: string
  color: string
}

export interface Activity {
  emoji: string
  label: string
}

export interface TimeSlot {
  day: string
  time: string
}

export interface Venue {
  id: number
  emoji: string
  name: string
  meta: string
  rating: string
  offer: string | null
  offerTitle?: string
  offerIcon?: string
}

export interface SlotResult {
  yes: number
  total: number
}
