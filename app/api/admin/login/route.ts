import { NextRequest, NextResponse } from 'next/server'
import { getAdminByLoginName } from '@/lib/db/admins'
import { comparePassword } from '@/lib/auth/password'
import { getSession } from '@/lib/auth/session'

export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { loginName, password } = body

        console.log('Login attempt for:', loginName)

        // Validate input
        if (!loginName || !password) {
            return NextResponse.json(
                { error: 'Login name and password are required' },
                { status: 400 }
            )
        }

        // Get admin from database
        console.log('Fetching admin from database...')
        const { data: admin, error } = await getAdminByLoginName(loginName)

        if (error) {
            console.error('Database error:', error)
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        if (!admin) {
            console.log('Admin not found')
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        console.log('Admin found:', admin.login_name)

        // Compare password
        console.log('Comparing password...')
        const isValidPassword = await comparePassword(password, admin.password)

        if (!isValidPassword) {
            console.log('Invalid password')
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        console.log('Password valid, creating session...')

        // Create session
        const session = await getSession()
        session.adminId = admin.id
        session.loginName = admin.login_name
        session.isLoggedIn = true
        await session.save()

        console.log('Session created successfully')

        return NextResponse.json({
            success: true,
            admin: {
                id: admin.id,
                loginName: admin.login_name,
            },
        })
    } catch (error) {
        console.error('Login error:', error)
        return NextResponse.json(
            { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        )
    }
}
