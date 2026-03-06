import crypto from 'node:crypto'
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
  console.error(
    'Usage: node backend/scripts/add-user.mjs --username <name> --password <password> [--display-name <name>] [--role <viewer|admin>] [--file <path>]'
  )
  process.exit(1)
}

function hashPassword(password) {
  const iterations = 120000
  const salt = crypto.randomBytes(16)
  const derived = crypto.pbkdf2Sync(password, salt, iterations, 32, 'sha256')

  return `pbkdf2$sha256$${iterations}$${salt.toString('base64')}$${derived.toString('base64')}`
}

function loadCatalog(usersFile) {
  if (!fs.existsSync(usersFile)) {
    return { users: [] }
  }

  const raw = fs.readFileSync(usersFile, 'utf8')
  const parsed = JSON.parse(raw)

  return {
    users: Array.isArray(parsed.users) ? parsed.users : []
  }
}

function saveCatalog(usersFile, catalog) {
  fs.mkdirSync(path.dirname(usersFile), { recursive: true })
  fs.writeFileSync(usersFile, `${JSON.stringify(catalog, null, 2)}\n`)
}

const args = parseArgs(process.argv.slice(2))
const username = args.username?.trim()
const password = args.password
const displayName = args['display-name']?.trim() || username
const role = args.role?.trim() || 'viewer'
const usersFile = path.resolve(args.file || defaultUsersFile)

if (!username || !password) {
  usage()
}

const catalog = loadCatalog(usersFile)
const passwordHash = hashPassword(password)
const existingIndex = catalog.users.findIndex(
  (entry) => String(entry.username).toLowerCase() === username.toLowerCase()
)
const userRecord = {
  username,
  displayName,
  role,
  enabled: true,
  passwordHash
}

if (existingIndex >= 0) {
  catalog.users[existingIndex] = userRecord
} else {
  catalog.users.push(userRecord)
}

saveCatalog(usersFile, catalog)

console.log(`${existingIndex >= 0 ? 'Updated' : 'Added'} user '${username}' in ${usersFile}`)
