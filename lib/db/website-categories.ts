import pool from '@/lib/mysql/connection'
import { RowDataPacket, ResultSetHeader } from 'mysql2'

export interface WebsiteCategoryDB {
    id: number
    key_name: string
    name: string
    description: string | null
    icon: string | null
    is_active: boolean
    show_on_home: boolean
    display_order: number
    template_count?: number
    created_at: string
    updated_at: string
}

export type WebsiteCategoryInsert = Omit<WebsiteCategoryDB, 'id' | 'created_at' | 'updated_at' | 'template_count'> & { id?: number }
export type WebsiteCategoryUpdate = Partial<Omit<WebsiteCategoryDB, 'id' | 'created_at' | 'updated_at' | 'template_count'>>

let categoryTableInitialized = false

const DEFAULT_CATEGORIES = [
    { key_name: 'selling', name: 'Bán hàng', description: 'Các mẫu website thương mại điện tử, bán lẻ và đặt hàng online', display_order: 1 },
    { key_name: 'interior', name: 'Nội thất', description: 'Mẫu website kiến trúc, thiết kế nội ngoại thất và đồ gia dụng', display_order: 2 },
    { key_name: 'realEstate', name: 'Bất động sản', description: 'Mẫu website dự án nhà đất, môi giới và quản lý bất động sản', display_order: 3 },
    { key_name: 'intro', name: 'Giới thiệu', description: 'Mẫu website doanh nghiệp, công ty, dịch vụ và profile thương hiệu', display_order: 4 },
    { key_name: 'education', name: 'Giáo dục', description: 'Mẫu website trường học, khóa học online, trung tâm ngoại ngữ và EdTech', display_order: 5 },
    { key_name: 'thoi-trang', name: 'Thời trang', description: 'Mẫu website quần áo, phụ kiện, trang sức và đồ xa xỉ', display_order: 6 },
    { key_name: 'my-pham', name: 'Mỹ phẩm', description: 'Mẫu website mỹ phẩm, spa, chăm sóc sắc đẹp và thẩm mỹ viện', display_order: 7 },
]

export async function ensureCategoryTableExists() {
    if (categoryTableInitialized) return
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS WebsiteCategories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                key_name VARCHAR(50) NOT NULL UNIQUE,
                name VARCHAR(100) NOT NULL,
                description VARCHAR(255) NULL,
                icon VARCHAR(50) NULL,
                is_active TINYINT(1) DEFAULT 1,
                show_on_home TINYINT(1) DEFAULT 1,
                display_order INT DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `)

        const [rows] = await pool.execute<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM WebsiteCategories')
        const count = rows[0]?.cnt || 0

        if (count === 0) {
            for (const cat of DEFAULT_CATEGORIES) {
                await pool.execute(
                    `INSERT INTO WebsiteCategories (key_name, name, description, is_active, show_on_home, display_order)
                     VALUES (?, ?, ?, 1, 1, ?)`,
                    [cat.key_name, cat.name, cat.description, cat.display_order]
                )
            }
        }
        categoryTableInitialized = true
    } catch (error) {
        console.error('Error ensuring WebsiteCategories table:', error)
    }
}

function parseCategoryRow(row: any): WebsiteCategoryDB {
    return {
        ...row,
        is_active: Boolean(row.is_active),
        show_on_home: Boolean(row.show_on_home),
        display_order: Number(row.display_order) || 0,
        template_count: row.template_count !== undefined ? Number(row.template_count) : 0,
    }
}

export async function getAllCategories(options?: { search?: string }) {
    await ensureCategoryTableExists()
    try {
        let sql = `
            SELECT c.*, 
                   COUNT(w.id) as template_count
            FROM WebsiteCategories c
            LEFT JOIN WebsiteTemplates w ON (w.category = c.key_name OR w.category_id = c.key_name)
            WHERE 1=1
        `
        const params: any[] = []

        if (options?.search) {
            sql += ' AND (c.name LIKE ? OR c.key_name LIKE ? OR c.description LIKE ?)'
            const term = `%${options.search}%`
            params.push(term, term, term)
        }

        sql += ' GROUP BY c.id ORDER BY c.display_order ASC, c.id ASC'

        const [rows] = await pool.execute<RowDataPacket[]>(sql, params)
        const data = (rows as any[]).map(parseCategoryRow)
        return { data, error: null }
    } catch (error: any) {
        console.error('getAllCategories error:', error)
        return { data: null, error }
    }
}

export async function getActiveCategories(showOnHomeOnly?: boolean) {
    await ensureCategoryTableExists()
    try {
        let sql = 'SELECT * FROM WebsiteCategories WHERE is_active = 1'
        if (showOnHomeOnly) {
            sql += ' AND show_on_home = 1'
        }
        sql += ' ORDER BY display_order ASC, id ASC'

        const [rows] = await pool.execute<RowDataPacket[]>(sql)
        const data = (rows as any[]).map(parseCategoryRow)
        return { data, error: null }
    } catch (error: any) {
        console.error('getActiveCategories error:', error)
        return { data: null, error }
    }
}

export async function getCategoryById(id: number) {
    await ensureCategoryTableExists()
    try {
        const [rows] = await pool.execute<RowDataPacket[]>(
            `SELECT c.*, COUNT(w.id) as template_count
             FROM WebsiteCategories c
             LEFT JOIN WebsiteTemplates w ON (w.category = c.key_name OR w.category_id = c.key_name)
             WHERE c.id = ?
             GROUP BY c.id`,
            [id]
        )
        if (rows.length === 0) return { data: null, error: null }
        return { data: parseCategoryRow(rows[0]), error: null }
    } catch (error: any) {
        console.error('getCategoryById error:', error)
        return { data: null, error }
    }
}

export async function createCategory(data: WebsiteCategoryInsert) {
    await ensureCategoryTableExists()
    try {
        const [result] = await pool.execute<ResultSetHeader>(
            `INSERT INTO WebsiteCategories (key_name, name, description, icon, is_active, show_on_home, display_order)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                data.key_name,
                data.name,
                data.description || null,
                data.icon || null,
                data.is_active !== undefined ? (data.is_active ? 1 : 0) : 1,
                data.show_on_home !== undefined ? (data.show_on_home ? 1 : 0) : 1,
                data.display_order ?? 0,
            ]
        )
        return getCategoryById(result.insertId)
    } catch (error: any) {
        console.error('createCategory error:', error)
        return { data: null, error }
    }
}

export async function updateCategory(id: number, data: WebsiteCategoryUpdate) {
    await ensureCategoryTableExists()
    try {
        const fields: string[] = []
        const params: any[] = []

        if (data.key_name !== undefined) { fields.push('key_name = ?'); params.push(data.key_name) }
        if (data.name !== undefined) { fields.push('name = ?'); params.push(data.name) }
        if (data.description !== undefined) { fields.push('description = ?'); params.push(data.description) }
        if (data.icon !== undefined) { fields.push('icon = ?'); params.push(data.icon) }
        if (data.is_active !== undefined) { fields.push('is_active = ?'); params.push(data.is_active ? 1 : 0) }
        if (data.show_on_home !== undefined) { fields.push('show_on_home = ?'); params.push(data.show_on_home ? 1 : 0) }
        if (data.display_order !== undefined) { fields.push('display_order = ?'); params.push(data.display_order) }

        if (fields.length === 0) {
            return getCategoryById(id)
        }

        params.push(id)
        await pool.execute(
            `UPDATE WebsiteCategories SET ${fields.join(', ')} WHERE id = ?`,
            params
        )

        return getCategoryById(id)
    } catch (error: any) {
        console.error('updateCategory error:', error)
        return { data: null, error }
    }
}

export async function deleteCategory(id: number) {
    await ensureCategoryTableExists()
    try {
        const [result] = await pool.execute<ResultSetHeader>(
            'DELETE FROM WebsiteCategories WHERE id = ?',
            [id]
        )
        return { success: result.affectedRows > 0, error: null }
    } catch (error: any) {
        console.error('deleteCategory error:', error)
        return { success: false, error }
    }
}
