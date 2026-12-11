import { NextResponse } from 'next/server'
import { getSession, SessionData } from '@/lib/auth/session'

/**
 * Verify that the incoming request has a valid authenticated admin iron-session.
 * Returns either the active session or a standardized 401 JSON NextResponse.
 */
export async function requireAdminSession(): Promise<
    | { session: SessionData; unauthorizedResponse: null }
    | { session: null; unauthorizedResponse: NextResponse }
> {
    const session = await getSession()
    if (!session || !session.isLoggedIn) {
        return {
            session: null,
            unauthorizedResponse: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
        }
    }
    return { session, unauthorizedResponse: null }
}
