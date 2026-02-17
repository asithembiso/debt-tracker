// Local storage utilities for guest mode

const DEBTS_KEY = 'debt_tracker_debts'

export const localStorageDebts = {
  getAll: () => {
    try {
      const debts = localStorage.getItem(DEBTS_KEY)
      return debts ? JSON.parse(debts) : []
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return []
    }
  },

  getOne: (id) => {
    const debts = localStorageDebts.getAll()
    return debts.find(d => d._id === id)
  },

  create: (debt) => {
    const debts = localStorageDebts.getAll()
    const newDebt = {
      ...debt,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    debts.push(newDebt)
    localStorage.setItem(DEBTS_KEY, JSON.stringify(debts))
    return newDebt
  },

  update: (id, updates) => {
    const debts = localStorageDebts.getAll()
    const index = debts.findIndex(d => d._id === id)
    if (index !== -1) {
      debts[index] = {
        ...debts[index],
        ...updates,
        updatedAt: new Date().toISOString()
      }
      localStorage.setItem(DEBTS_KEY, JSON.stringify(debts))
      return debts[index]
    }
    return null
  },

  delete: (id) => {
    const debts = localStorageDebts.getAll()
    const filtered = debts.filter(d => d._id !== id)
    localStorage.setItem(DEBTS_KEY, JSON.stringify(filtered))
    return true
  },

  clear: () => {
    localStorage.removeItem(DEBTS_KEY)
  }
}
