/**
 * Mengganti password satu akun dan membuka kunci login-nya. Email yang belum ada dibuatkan akun admin.
 * Password diketik sendiri (tidak tampil).
 *
 *   npm run reset:password                 # database lokal
 *   TARGET=cloud npm run reset:password    # database production (memakai .env.cloud)
 */
import { readFileSync } from 'node:fs'
import { createInterface } from 'node:readline/promises'
import { Writable } from 'node:stream'

if (process.env.TARGET === 'cloud') {
  const url = /^CLOUD_DATABASE_URL=["']?([^"'\n]+)/m.exec(readFileSync('.env.cloud', 'utf8'))?.[1]
  if (!url) throw new Error('CLOUD_DATABASE_URL tidak ada di .env.cloud')
  process.env.DATABASE_URL = url
  process.env.DATABASE_SSL = 'true'
}

let isMuted = false
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!isMuted) process.stdout.write(chunk)
    done()
  },
})
const prompt = createInterface({ input: process.stdin, output, terminal: true })

const email = (await prompt.question('Email akun: ')).trim().toLowerCase()
process.stdout.write('Password baru (tidak tampil): ')
isMuted = true
const password = await prompt.question('')
isMuted = false
prompt.close()
process.stdout.write('\n')

const { getPayload } = await import('payload')
const { default: config } = await import('@payload-config')
const payload = await getPayload({ config })

try {
  const { docs } = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
    overrideAccess: true,
  })
  if (docs[0]) {
    await payload.update({
      collection: 'users',
      id: docs[0].id,
      data: { password, loginAttempts: 0, lockUntil: null } as never,
      overrideAccess: true,
    })
    console.log(`Password ${email} sudah diganti.`)
  } else {
    await payload.create({
      collection: 'users',
      data: { email, password, roles: ['admin'] },
      overrideAccess: true,
    })
    console.log(`Akun admin ${email} sudah dibuat.`)
  }
  process.exit(0)
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exit(1)
}
