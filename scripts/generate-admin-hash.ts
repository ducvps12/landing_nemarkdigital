/**
 * Script to generate hashed password for admin user
 * Run this to get the hashed password to insert into the Admins table
 */

import { generateAdminPassword } from '../lib/auth/password'

async function main() {
    console.log('Generating hashed password for admin123...\n')
    const hashedPassword = await generateAdminPassword()
    console.log('\n✅ Copy the hashed password above and insert it into your Admins table')
    console.log('\nSQL Example:')
    console.log(`INSERT INTO "Admins" (login_name, password_hash) VALUES ('admin', '${hashedPassword}');`)
}

main()
