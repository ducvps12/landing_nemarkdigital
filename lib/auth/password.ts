import bcrypt from 'bcryptjs'

/**
 * Hash a password using bcryptjs
 */
export async function hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(password, salt)
}

/**
 * Compare a plain text password with a hashed password
 */
export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword)
}

/**
 * Generate hashed password for admin123
 * Run this script to get the hashed password for database insertion
 */
export async function generateAdminPassword() {
    const password = 'admin123'
    const hashed = await hashPassword(password)
    console.log('Hashed password for admin123:', hashed)
    return hashed
}
