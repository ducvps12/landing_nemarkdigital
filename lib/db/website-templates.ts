import pool from '@/lib/mysql/connection'
import { RowDataPacket, ResultSetHeader } from 'mysql2'
import { websiteTemplates, WebsiteTemplate } from '@/lib/websiteData'

export interface WebsiteTemplateDB {
    id: number
    slug: string
    title: string
    category: string
    category_id: string
    category_label: string
    subcategories: string[]
    price: string
    time: string
    description: string
    demo_url: string
    image: string
    main_images: string[]
    features: string[]
    details: { label: string; value: string }[]
    tags: string[]
    rating: number
    likes: number
    is_featured: boolean
    is_active: boolean
    display_order: number
    created_at: string
    updated_at: string
}

export type WebsiteTemplateInsert = Omit<WebsiteTemplateDB, 'id' | 'created_at' | 'updated_at'> & { id?: number }
export type WebsiteTemplateUpdate = Partial<Omit<WebsiteTemplateDB, 'id' | 'created_at' | 'updated_at'>>

let tableInitialized = false

export async function ensureTableExists() {
    if (tableInitialized) return
    try {
        await pool.execute(`
            CREATE TABLE IF NOT EXISTS WebsiteTemplates (
                id INT AUTO_INCREMENT PRIMARY KEY,
                slug VARCHAR(150) NOT NULL UNIQUE,
                title VARCHAR(255) NOT NULL,
                category VARCHAR(50) NOT NULL DEFAULT 'selling',
                category_id VARCHAR(50) NOT NULL DEFAULT 'ban-hang',
                category_label VARCHAR(100) NOT NULL DEFAULT 'Bán hàng',
                subcategories JSON,
                price VARCHAR(100) DEFAULT 'Liên hệ',
                time VARCHAR(100) DEFAULT '3-5 ngày',
                description TEXT,
                demo_url VARCHAR(255) DEFAULT '',
                image TEXT NOT NULL,
                main_images JSON,
                features JSON,
                details JSON,
                tags JSON,
                rating DECIMAL(2,1) DEFAULT 5.0,
                likes INT DEFAULT 100,
                is_featured TINYINT(1) DEFAULT 1,
                display_order INT DEFAULT 0,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `)

        // Check if empty, then seed default data from websiteTemplates
        const [rows] = await pool.execute<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM WebsiteTemplates')
        const count = rows[0]?.cnt || 0

        if (count === 0 && websiteTemplates && websiteTemplates.length > 0) {
            for (let i = 0; i < websiteTemplates.length; i++) {
                const item = websiteTemplates[i]
                await pool.execute(
                    `INSERT INTO WebsiteTemplates 
                    (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, display_order)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        item.slug,
                        item.title,
                        item.category,
                        item.categoryId,
                        item.categoryLabel,
                        JSON.stringify(item.subcategories || []),
                        item.price || 'Liên hệ',
                        item.time || '3-5 ngày',
                        item.description || '',
                        item.demoUrl || `/mau-website/${item.slug}`,
                        item.image,
                        JSON.stringify(item.mainImages || [item.image]),
                        JSON.stringify(item.features || []),
                        JSON.stringify(item.details || []),
                        JSON.stringify(item.tags || []),
                        item.rating || 5.0,
                        item.likes || 100,
                        1,
                        i
                    ]
                )
            }
        }
        try {
            await pool.execute('ALTER TABLE WebsiteTemplates ADD COLUMN is_active TINYINT(1) DEFAULT 1')
        } catch { /* already exists */ }

        tableInitialized = true
    } catch (error) {
        console.error('Error ensuring WebsiteTemplates table:', error)
    }
}

function parseJsonFields(row: any): WebsiteTemplateDB {
    return {
        ...row,
        subcategories: typeof row.subcategories === 'string' ? JSON.parse(row.subcategories) : (row.subcategories || []),
        main_images: typeof row.main_images === 'string' ? JSON.parse(row.main_images) : (row.main_images || []),
        features: typeof row.features === 'string' ? JSON.parse(row.features) : (row.features || []),
        details: typeof row.details === 'string' ? JSON.parse(row.details) : (row.details || []),
        tags: typeof row.tags === 'string' ? JSON.parse(row.tags) : (row.tags || []),
        is_featured: Boolean(row.is_featured),
        is_active: row.is_active !== undefined ? Boolean(row.is_active) : true,
        rating: Number(row.rating) || 5.0,
        likes: Number(row.likes) || 0,
        display_order: Number(row.display_order) || 0,
    }
}

export async function getAllWebsiteTemplates(options?: { featuredOnly?: boolean; activeOnly?: boolean; search?: string; category?: string }) {
    await ensureTableExists()
    try {
        let sql = 'SELECT * FROM WebsiteTemplates WHERE 1=1'
        const params: any[] = []

        if (options?.activeOnly) {
            sql += ' AND is_active = 1'
        }
        if (options?.featuredOnly) {
            sql += ' AND is_featured = 1'
        }
        if (options?.category && options.category !== 'all' && options.category !== 'Tất cả') {
            sql += ' AND (category = ? OR category_id = ? OR category_label = ?)'
            params.push(options.category, options.category, options.category)
        }
        if (options?.search) {
            sql += ' AND (title LIKE ? OR description LIKE ? OR slug LIKE ?)'
            const term = `%${options.search}%`
            params.push(term, term, term)
        }

        sql += ' ORDER BY display_order ASC, id ASC'

        const [rows] = await pool.execute<RowDataPacket[]>(sql, params)
        const data = (rows as any[]).map(parseJsonFields)
        return { data, error: null }
    } catch (error: any) {
        console.error('getAllWebsiteTemplates error:', error)
        return { data: null, error }
    }
}

export async function getWebsiteTemplateById(id: number) {
    await ensureTableExists()
    try {
        const [rows] = await pool.execute<RowDataPacket[]>(
            'SELECT * FROM WebsiteTemplates WHERE id = ?',
            [id]
        )
        if (rows.length === 0) return { data: null, error: null }
        return { data: parseJsonFields(rows[0]), error: null }
    } catch (error: any) {
        console.error('getWebsiteTemplateById error:', error)
        return { data: null, error }
    }
}

export async function getWebsiteTemplateBySlug(slug: string) {
    await ensureTableExists()
    try {
        const [rows] = await pool.execute<RowDataPacket[]>(
            'SELECT * FROM WebsiteTemplates WHERE slug = ?',
            [slug]
        )
        if (rows.length === 0) return { data: null, error: null }
        return { data: parseJsonFields(rows[0]), error: null }
    } catch (error: any) {
        console.error('getWebsiteTemplateBySlug error:', error)
        return { data: null, error }
    }
}

export async function createWebsiteTemplate(data: WebsiteTemplateInsert) {
    await ensureTableExists()
    try {
        const [result] = await pool.execute<ResultSetHeader>(
            `INSERT INTO WebsiteTemplates 
            (slug, title, category, category_id, category_label, subcategories, price, time, description, demo_url, image, main_images, features, details, tags, rating, likes, is_featured, display_order)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                data.slug,
                data.title,
                data.category || 'selling',
                data.category_id || 'ban-hang',
                data.category_label || 'Bán hàng',
                JSON.stringify(data.subcategories || []),
                data.price || 'Liên hệ',
                data.time || '3-5 ngày',
                data.description || '',
                data.demo_url || `/mau-website/${data.slug}`,
                data.image,
                JSON.stringify(data.main_images || [data.image]),
                JSON.stringify(data.features || []),
                JSON.stringify(data.details || []),
                JSON.stringify(data.tags || []),
                data.rating ?? 5.0,
                data.likes ?? 100,
                data.is_featured ? 1 : 0,
                data.display_order ?? 0
            ]
        )
        return getWebsiteTemplateById(result.insertId)
    } catch (error: any) {
        console.error('createWebsiteTemplate error:', error)
        return { data: null, error }
    }
}

export async function updateWebsiteTemplate(id: number, data: WebsiteTemplateUpdate) {
    await ensureTableExists()
    try {
        const fields: string[] = []
        const params: any[] = []

        if (data.slug !== undefined) { fields.push('slug = ?'); params.push(data.slug) }
        if (data.title !== undefined) { fields.push('title = ?'); params.push(data.title) }
        if (data.category !== undefined) { fields.push('category = ?'); params.push(data.category) }
        if (data.category_id !== undefined) { fields.push('category_id = ?'); params.push(data.category_id) }
        if (data.category_label !== undefined) { fields.push('category_label = ?'); params.push(data.category_label) }
        if (data.subcategories !== undefined) { fields.push('subcategories = ?'); params.push(JSON.stringify(data.subcategories)) }
        if (data.price !== undefined) { fields.push('price = ?'); params.push(data.price) }
        if (data.time !== undefined) { fields.push('time = ?'); params.push(data.time) }
        if (data.description !== undefined) { fields.push('description = ?'); params.push(data.description) }
        if (data.demo_url !== undefined) { fields.push('demo_url = ?'); params.push(data.demo_url) }
        if (data.image !== undefined) { fields.push('image = ?'); params.push(data.image) }
        if (data.main_images !== undefined) { fields.push('main_images = ?'); params.push(JSON.stringify(data.main_images)) }
        if (data.features !== undefined) { fields.push('features = ?'); params.push(JSON.stringify(data.features)) }
        if (data.details !== undefined) { fields.push('details = ?'); params.push(JSON.stringify(data.details)) }
        if (data.tags !== undefined) { fields.push('tags = ?'); params.push(JSON.stringify(data.tags)) }
        if (data.rating !== undefined) { fields.push('rating = ?'); params.push(data.rating) }
        if (data.likes !== undefined) { fields.push('likes = ?'); params.push(data.likes) }
        if (data.is_featured !== undefined) { fields.push('is_featured = ?'); params.push(data.is_featured ? 1 : 0) }
        if (data.is_active !== undefined) { fields.push('is_active = ?'); params.push(data.is_active ? 1 : 0) }
        if (data.display_order !== undefined) { fields.push('display_order = ?'); params.push(data.display_order) }

        if (fields.length === 0) {
            return getWebsiteTemplateById(id)
        }

        params.push(id)
        await pool.execute(
            `UPDATE WebsiteTemplates SET ${fields.join(', ')} WHERE id = ?`,
            params
        )

        return getWebsiteTemplateById(id)
    } catch (error: any) {
        console.error('updateWebsiteTemplate error:', error)
        return { data: null, error }
    }
}

export async function deleteWebsiteTemplate(id: number) {
    await ensureTableExists()
    try {
        const [result] = await pool.execute<ResultSetHeader>(
            'DELETE FROM WebsiteTemplates WHERE id = ?',
            [id]
        )
        return { success: result.affectedRows > 0, error: null }
    } catch (error: any) {
        console.error('deleteWebsiteTemplate error:', error)
        return { success: false, error }
    }
}
