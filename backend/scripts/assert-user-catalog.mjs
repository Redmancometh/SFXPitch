import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const defaultUsersFile = path.resolve(__dirname, '..', 'config', 'users.json')

function parseArgs(argv) {
  const args = {}

  for (let index = 0; index < argv.length; index += 1) {
    const token = argv[index]

    if (!token.startsWith('--')) {
      continue
    }

    const key = token.slice(2)
    const next = argv[index + 1]

    if (!next || next.startsWith('--')) {
      args[key] = 'true'
      continue
    }

    args[key] = next
    index += 1
  }

  return args
}

function usage() {
  console.error('Usage: node backend/scripts/assert-user-catalog.mjs [--file <path>]')
  process.exit(1)
}

const args = parseArgs(process.argv.slice(2))

if (args.help === 'true') {
  usage()
}

const usersFile = path.resolve(args.file || defaultUsersFile)

if (!fs.existsSync(usersFile)) {
  console.error(`User catalog missing: ${usersFile}`)
  process.exit(1)
}

const raw = fs.readFileSync(usersFile, 'utf8')
const parsed = JSON.parse(raw)
const users = Array.isArray(parsed.users) ? parsed.users : []
const enabledUsers = users.filter((user) => user && user.enabled !== false)

if (enabledUsers.length === 0) {
  console.error(`User catalog has no enabled users: ${usersFile}`)
  process.exit(1)
}

console.log(`User catalog ready: ${enabledUsers.length} enabled user(s) in ${usersFile}`)
