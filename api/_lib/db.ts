import { neon } from '@neondatabase/serverless'
import { env } from './http.js'

/**
 * Use it as a template: sql`select … where id = ${id}`.
 * The values travel separately from the SQL, so nothing a visitor types can run as SQL.
 */
export const connect = () => neon(env('DATABASE_URL'))

/** Postgres error 23P01: the no_overlap rule in db/schema.sql refused the booking */
export const isOverlap = (error: unknown) =>
  typeof error === 'object' && error !== null && 'code' in error && error.code === '23P01'
