import { NextResponse } from 'next/server'
import pool from '@/lib/mysql/connection'
import { RowDataPacket } from 'mysql2'

export async function GET() {
    try {
        const [rows] = await pool.execute<RowDataPacket[]>(
            `SELECT id, project_name, client_name, project_type, status, budget, start_date, completed_date, progress, description, tech_stack, notes
             FROM Projects
             WHERE status IN ('completed', 'in_progress', 'review')
             ORDER BY FIELD(status, 'completed', 'review', 'in_progress'), id DESC`
        )
        return NextResponse.json({ data: rows })
    } catch (error) {
        console.error('Public projects error:', error)
        return NextResponse.json({ data: [], fallback: true })
    }
}
