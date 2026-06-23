import { createContext, useContext, useState } from 'react'

// ─────────────────────────────────────────────────────────────
// DEMO CREDENTIALS
// Replace with real API call once backend auth is ready
// ─────────────────────────────────────────────────────────────
const DEMO_USERS = [
  { id: 'TR-030316', name: 'Bikas Debbarma',       role: 'USER',  dept: 'Finance Department'    },
  { id: 'TR-064617', name: 'Purnima Reang',          role: 'USER',  dept: 'Health & Family Welfare'},
  { id: 'TR-074163', name: 'Subal Chandra Tripura',  role: 'USER',  dept: 'IT & e-Governance'    },
  { id: 'TR-051284', name: 'Rina Chakma',            role: 'USER',  dept: 'Education Department' },
  { id: 'TR-039471', name: 'Pradip Kumar Jamatia',   role: 'USER',  dept: 'Rural Development'    },
  { id: 'TR-086320', name: 'Sumitra Devi Koloi',     role: 'USER',  dept: 'Social Welfare'       },
  { id: 'TR-022956', name: 'Debajit Bhowmik',        role: 'USER',  dept: 'Public Works Dept'    },
  { id: 'TR-068193', name: 'Kalpana Darlong',        role: 'USER',  dept: 'Revenue Department'   },
  { id: 'TR-045702', name: 'Nirmal Tripura',         role: 'USER',  dept: 'Tourism Department'   },
  { id: 'ADMIN-001', name: 'Reporting Officer',       role: 'ADMIN', dept: 'HR Department'        },
  { id: 'ADMIN-002', name: 'District Collector',     role: 'ADMIN', dept: 'Revenue Department'   },
]

const DEMO_PASSWORD = 'hrms@123'  // same password for all demo accounts

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  // ── Login ─────────────────────────────────────────────────────
  // When backend is ready replace this with:
  // const res = await api.post('/auth/login', { employeeId, password })
  // setUser(res.data)
  const login = (employeeId, password) => {
    setError('')

    if (!employeeId.trim() || !password.trim()) {
      setError('Please enter both Employee ID and Password.')
      return false
    }

    if (password !== DEMO_PASSWORD) {
      setError('Incorrect password. Use hrms@123 for demo.')
      return false
    }

    const found = DEMO_USERS.find(
      u => u.id.toLowerCase() === employeeId.trim().toLowerCase()
    )

    if (!found) {
      setError('Employee ID not found. Check your ID and try again.')
      return false
    }

    setUser(found)
    return true
  }

  const logout = () => {
    setUser(null)
    setError('')
  }

  const isUser  = user?.role === 'USER'
  const isAdmin = user?.role === 'ADMIN'

  return (
    <AuthContext.Provider value={{ user, error, setError, login, logout, isUser, isAdmin }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
