import { NextResponse } from 'next/server'
import { requireAdminSession } from '@/lib/auth/with-admin-auth'
import pool from '@/lib/mysql/connection'
import { RowDataPacket } from 'mysql2'

export async function GET() {
    const { unauthorizedResponse } = await requireAdminSession()
    if (unauthorizedResponse) return unauthorizedResponse

    try {
        const [
            [contactsRows],
            [blogsRows],
            [templatesRows],
            [categoriesRows],
            [optionsRows],
            [financeRows],
            [legalRows],
            [riskRows],
            [recentLeads],
            [urgentLegal],
        ] = await Promise.all([
            pool.execute<RowDataPacket[]>('SELECT COUNT(*) as total FROM CustomerInfomations'),
            pool.execute<RowDataPacket[]>('SELECT COUNT(*) as total FROM Blogs'),
            pool.execute<RowDataPacket[]>('SELECT COUNT(*) as total, SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) as active_count FROM WebsiteTemplates'),
            pool.execute<RowDataPacket[]>('SELECT COUNT(*) as total FROM WebsiteCategories'),
            pool.execute<RowDataPacket[]>('SELECT COUNT(*) as total FROM Options'),
            pool.execute<RowDataPacket[]>(`SELECT COALESCE(SUM(CASE WHEN record_type='income' THEN amount ELSE 0 END), 0) as income, COALESCE(SUM(CASE WHEN record_type='expense' THEN amount ELSE 0 END), 0) as expense FROM FinancialRecords`),
            pool.execute<RowDataPacket[]>(`SELECT COUNT(*) as total, SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_count, SUM(CASE WHEN status = 'overdue' THEN 1 ELSE 0 END) as overdue_count FROM LegalChecklistItems`),
            pool.execute<RowDataPacket[]>(`SELECT COUNT(*) as total, SUM(CASE WHEN status != 'resolved' AND severity IN ('critical','high') THEN 1 ELSE 0 END) as high_open FROM RiskItems`),
            pool.execute<RowDataPacket[]>('SELECT id, fullname, email, phone_number, product, customer_message FROM CustomerInfomations ORDER BY id DESC LIMIT 8'),
            pool.execute<RowDataPacket[]>(`SELECT id, title, category, deadline, status, priority FROM LegalChecklistItems WHERE status != 'completed' ORDER BY FIELD(priority,'critical','high','medium','low'), deadline ASC LIMIT 5`),
        ])

        let projectStats = { total: 0, in_progress: 0, completed: 0, total_budget: 0, total_paid: 0 }
        try {
            const [pRows] = await pool.execute<RowDataPacket[]>(`
                SELECT
                    COUNT(*) as total,
                    SUM(CASE WHEN status IN ('planning','in_progress','review') THEN 1 ELSE 0 END) as in_progress,
                    SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed,
                    COALESCE(SUM(budget), 0) as total_budget,
                    COALESCE(SUM(paid_amount), 0) as total_paid
                FROM Projects
            `)
            if (pRows[0]) {
                projectStats = {
                    total: Number(pRows[0].total || 0),
                    in_progress: Number(pRows[0].in_progress || 0),
                    completed: Number(pRows[0].completed || 0),
                    total_budget: Number(pRows[0].total_budget || 0),
                    total_paid: Number(pRows[0].total_paid || 0),
                }
            }
        } catch {
            // Projects table may not exist yet before migration
        }

        const income = Number(financeRows[0]?.income || 0)
        const expense = Number(financeRows[0]?.expense || 0)

        return NextResponse.json({
            data: {
                leadsCount: Number(contactsRows[0]?.total || 0),
                blogsCount: Number(blogsRows[0]?.total || 0),
                templatesCount: Number(templatesRows[0]?.total || 0),
                activeTemplatesCount: Number(templatesRows[0]?.active_count || 0),
                categoriesCount: Number(categoriesRows[0]?.total || 0),
                optionsCount: Number(optionsRows[0]?.total || 0),
                projects: projectStats,
                finance: {
                    income,
                    expense,
                    profit: income - expense,
                },
                legal: {
                    total: Number(legalRows[0]?.total || 0),
                    completed: Number(legalRows[0]?.completed_count || 0),
                    overdue: Number(legalRows[0]?.overdue_count || 0),
                },
                risks: {
                    total: Number(riskRows[0]?.total || 0),
                    highOpen: Number(riskRows[0]?.high_open || 0),
                },
                recentLeads: recentLeads || [],
                urgentLegal: urgentLegal || [],
            },
        })
    } catch (error) {
        console.error('Admin dashboard stats error:', error)
        return NextResponse.json({ error: 'Failed to load dashboard stats' }, { status: 500 })
    }
}
