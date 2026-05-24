import type { Friend, Activity, TimeSlot, Venue } from '../types'
import { C } from './colors'

export const FRIENDS: Friend[] = [
  { id: 0, name: 'Morgan', init: 'M', color: C.terra },
  { id: 1, name: 'Riley',  init: 'R', color: '#7B8EC9' },
  { id: 2, name: 'Parker', init: 'P', color: '#C97BAD' },
  { id: 3, name: 'Sam',    init: 'S', color: C.sage },
  { id: 4, name: 'Kai',    init: 'K', color: C.gold },
]

export const ACTIVITIES: Activity[] = [
  { emoji: '☕', label: 'Coffee' },
  { emoji: '🍜', label: 'Dinner' },
  { emoji: '🥞', label: 'Brunch' },
  { emoji: '🥾', label: 'Hike' },
  { emoji: '🎬', label: 'Movie' },
  { emoji: '🍻', label: 'Drinks' },
  { emoji: '🏀', label: 'Sports' },
  { emoji: '🎮', label: 'Gaming' },
]

export const TIMESLOTS: TimeSlot[] = [
  { day: 'Saturday, Mar 1', time: 'Morning (9–11 AM)' },
  { day: 'Saturday, Mar 1', time: 'Afternoon (2–5 PM)' },
  { day: 'Sunday, Mar 2',   time: 'Morning (10 AM–12 PM)' },
]

export const VENUES: Venue[] = [
  {
    id: 0,
    emoji: '☕',
    name: 'Blue Bottle Coffee',
    meta: 'Hayes Valley · 0.3 mi',
    rating: '4.6',
    offerTitle: 'Letz Group Offer',
    offerIcon: '🎁',
    offer: '15% off for groups of 3+',
  },
  {
    id: 1,
    emoji: '☕',
    name: 'Sightglass Coffee',
    meta: 'SoMa · 0.8 mi',
    rating: '4.5',
    offerTitle: 'Free pastry',
    offerIcon: '☕',
    offer: 'Free pastry with every order',
  },
  {
    id: 2,
    emoji: '☕',
    name: 'Ritual Coffee',
    meta: 'Hayes Valley · 0.4 mi',
    rating: '4.4',
    offer: null,
  },
  {
    id: 3,
    emoji: '🫖',
    name: 'Verve Coffee',
    meta: 'Downtown · 1.1 mi',
    rating: '4.7',
    offerTitle: 'Buy 3 get 1 free',
    offerIcon: '🎉',
    offer: 'Buy 3 get 1 free · Groups of 4+',
  },
]

export const HOODS = ['📍 Near me', 'Hayes Valley', 'Mission', 'SoMa', 'Castro']
