/**
 * Demo booking times, used only while the database cannot be reached.
 *
 * Jilebi is a portfolio concept on a free Supabase plan, which pauses when
 * unused. Visitors can still try the booking flow, but nothing is stored or
 * emailed, and the interface says so.
 */

// Mirrors the seed data in supabase/migrations/001_initial_schema.sql.
const OPEN_DAYS = [0, 2, 3, 4, 5, 6] // Monday (1) is closed
const SITTINGS = [
  ['12:00:00', '14:00:00'],
  ['18:00:00', '20:00:00'],
  ['20:00:00', '22:00:00'],
]
const CAPACITY = 20

// Version 0 is never produced by Postgres, so these cannot match a real slot.
const demoSlotId = (dayOfWeek: number, index: number) =>
  `de300000-0000-0000-0000-0000000000${dayOfWeek}${index}`

export function getDemoSlots(dayOfWeek: number) {
  if (!OPEN_DAYS.includes(dayOfWeek)) return []

  return SITTINGS.map(([start_time, end_time], index) => ({
    id: demoSlotId(dayOfWeek, index),
    start_time,
    end_time,
    max_capacity: CAPACITY,
    booked: 0,
    available: true,
  }))
}

export function isDemoSlotId(id: string): boolean {
  return id.startsWith('de300000-0000-0000-')
}

/**
 * supabase-js reports status 0 when the request never reached the server.
 * Paused projects and gateway failures answer with a status above 500.
 */
export function isDatabaseUnreachable(status: number | undefined): boolean {
  return status === 0 || (status !== undefined && status > 500)
}
