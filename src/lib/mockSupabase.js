// Mock Supabase client for local development without Supabase connection
class MockSupabase {
  constructor() {
    // Initialize mock data
    this.products = this.loadFromStorage('products') || this.getDefaultProducts()
    this.orders = this.loadFromStorage('orders') || []
    this.invoices = this.loadFromStorage('invoices') || []
    this.posSales = this.loadFromStorage('pos_sales') || []
    this.users = this.loadFromStorage('users') || []
    this.currentUser = this.loadFromStorage('currentUser') || null
    
    // Save to storage whenever data changes
    this.saveToStorage('products', this.products)
  }

  loadFromStorage(key) {
    try {
      const data = localStorage.getItem(`mock_${key}`)
      return data ? JSON.parse(data) : null
    } catch {
      return null
    }
  }

  saveToStorage(key, data) {
    try {
      localStorage.setItem(`mock_${key}`, JSON.stringify(data))
    } catch (e) {
      console.error('Error saving to storage:', e)
    }
  }

  getDefaultProducts() {
    return [
      {
        id: '1',
        name: 'A4 Copy Paper',
        category: 'Paper',
        price: 250.00,
        stock: 100,
        description: 'High quality A4 size copy paper, 500 sheets per pack',
        image_url: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Blue Ballpoint Pen',
        category: 'Writing',
        price: 10.00,
        stock: 500,
        description: 'Smooth writing blue ballpoint pen',
        image_url: 'https://images.unsplash.com/photo-1583484963886-cfe2bff2945f?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Stapler',
        category: 'Office Supplies',
        price: 150.00,
        stock: 50,
        description: 'Heavy duty office stapler',
        image_url: 'https://images.unsplash.com/photo-1564422170193-4e0f7e19a3e8?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '4',
        name: 'Sticky Notes',
        category: 'Office Supplies',
        price: 45.00,
        stock: 200,
        description: 'Colorful sticky notes, 5 pads per pack',
        image_url: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '5',
        name: 'Plastic Folder',
        category: 'Storage',
        price: 35.00,
        stock: 150,
        description: 'Transparent plastic folder with pockets',
        image_url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '6',
        name: 'Disposable Cups',
        category: 'Disposables',
        price: 120.00,
        stock: 300,
        description: 'Pack of 100 disposable paper cups',
        image_url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '7',
        name: 'Paper Plates',
        category: 'Disposables',
        price: 80.00,
        stock: 250,
        description: 'Eco-friendly paper plates, 50 per pack',
        image_url: 'https://images.unsplash.com/photo-1589620580407-16e9c80a4c0c?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '8',
        name: 'Notebook',
        category: 'Paper',
        price: 85.00,
        stock: 180,
        description: 'Spiral bound notebook, 200 pages',
        image_url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '9',
        name: 'Marker Pen Set',
        category: 'Writing',
        price: 180.00,
        stock: 75,
        description: 'Set of 12 colorful marker pens',
        image_url: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10',
        name: 'Disposable Gloves',
        category: 'Disposables',
        price: 200.00,
        stock: 120,
        description: 'Box of 100 disposable latex-free gloves',
        image_url: 'https://images.unsplash.com/photo-1584622784357-9153926c5a87?w=400',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ]
  }

  // Mock table method
  from(table) {
    return new MockTable(this, table)
  }

  // Mock auth methods
  auth = {
    getSession: async () => {
      return {
        data: { session: this.currentUser ? { user: this.currentUser } : null },
        error: null
      }
    },
    getUser: async () => {
      return {
        data: { user: this.currentUser },
        error: null
      }
    },
    signInWithPassword: async ({ email, password }) => {
      // For mock mode, accept any email/password or create user
      const user = {
        id: 'mock-user-id',
        email: email,
        created_at: new Date().toISOString()
      }
      this.currentUser = user
      this.saveToStorage('currentUser', user)
      
      // Add to users table if not exists
      if (!this.users.find(u => u.id === user.id)) {
        this.users.push({
          id: user.id,
          email: user.email,
          role: 'admin',
          created_at: new Date().toISOString()
        })
        this.saveToStorage('users', this.users)
      }

      return {
        data: { user, session: { user } },
        error: null
      }
    },
    signOut: async () => {
      this.currentUser = null
      this.saveToStorage('currentUser', null)
      return { error: null }
    },
    onAuthStateChange: (callback) => {
      // Mock subscription
      callback('SIGNED_IN', { user: this.currentUser })
      return {
        data: { subscription: {} },
        unsubscribe: () => {}
      }
    }
  }

  // Mock storage methods
  storage = {
    from: (bucket) => ({
      upload: async (path, file, options) => {
        // In mock mode, we'll create a blob URL
        const blobUrl = URL.createObjectURL(file)
        return { data: { path }, error: null }
      },
      getPublicUrl: (path) => {
        return {
          data: { publicUrl: `mock-storage-url/${path}` }
        }
      }
    })
  }
}

// Mock table query builder
class MockTable {
  constructor(mockSupabase, tableName) {
    this.mockSupabase = mockSupabase
    this.tableName = tableName
    this.filters = []
    this.orderBy = null
    this.limit = null
    this.select = '*'
    this.single = false
    this.countOnly = false
    this.relations = null // For nested selects like orders (*)
  }

  select(columns, options) {
    this.select = columns
    this.countOnly = options?.count === 'exact' && options?.head === true
    
    // Handle nested selects like "*, orders (*)" or multiline template strings
    if (typeof columns === 'string') {
      // Normalize the string (remove newlines, extra spaces)
      const normalized = columns.replace(/\s+/g, ' ').trim()
      if (normalized.includes('(')) {
        // Parse nested relations - simple implementation
        this.relations = {}
        const relationRegex = /(\w+)\(([^)]+)\)/g
        let match
        while ((match = relationRegex.exec(normalized)) !== null) {
          const table = match[1]
          const fields = match[2].trim()
          this.relations[table] = fields === '*' ? '*' : fields.split(',').map(f => f.trim())
        }
      }
    }
    
    return this
  }

  eq(column, value) {
    this.filters.push({ type: 'eq', column, value })
    return this
  }

  gt(column, value) {
    this.filters.push({ type: 'gt', column, value })
    return this
  }

  lt(column, value) {
    this.filters.push({ type: 'lt', column, value })
    return this
  }

  gte(column, value) {
    this.filters.push({ type: 'gte', column, value })
    return this
  }

  lte(column, value) {
    this.filters.push({ type: 'lte', column, value })
    return this
  }

  order(column, options = {}) {
    this.orderBy = { column, ascending: options.ascending !== false }
    return this
  }

  limit(count) {
    this.limit = count
    return this
  }

  single() {
    this.single = true
    return this
  }

  async execute() {
    return new Promise((resolve) => {
      let data = [...this.mockSupabase[this.tableName]]

      // Apply filters
      this.filters.forEach(filter => {
        switch (filter.type) {
          case 'eq':
            data = data.filter(item => item[filter.column] === filter.value)
            break
          case 'gt':
            data = data.filter(item => item[filter.column] > filter.value)
            break
          case 'lt':
            data = data.filter(item => item[filter.column] < filter.value)
            break
          case 'gte':
            data = data.filter(item => item[filter.column] >= filter.value)
            break
          case 'lte':
            data = data.filter(item => item[filter.column] <= filter.value)
            break
        }
      })

      // Apply ordering
      if (this.orderBy) {
        data.sort((a, b) => {
          const aVal = a[this.orderBy.column]
          const bVal = b[this.orderBy.column]
          if (this.orderBy.ascending) {
            return aVal > bVal ? 1 : aVal < bVal ? -1 : 0
          } else {
            return aVal < bVal ? 1 : aVal > bVal ? -1 : 0
          }
        })
      }

      // Apply limit
      if (this.limit !== null) {
        data = data.slice(0, this.limit)
      }

      // Handle count only query
      if (this.countOnly) {
        resolve({
          count: data.length,
          error: null
        })
        return
      }

      // Handle relations (nested selects)
      if (this.relations) {
        data = data.map(item => {
          const result = { ...item }
          Object.keys(this.relations).forEach(relationTable => {
            // For invoices -> orders relation
            if (relationTable === 'orders' && this.tableName === 'invoices') {
              const order = this.mockSupabase.orders.find(o => o.id === item.order_id)
              if (order) {
                result.orders = order
              }
            }
          })
          return result
        })
      }

      // Handle single
      if (this.single) {
        resolve({
          data: data[0] || null,
          error: data[0] ? null : { message: 'No rows returned' }
        })
        return
      }

      resolve({ data, error: null })
    })
  }

  then(onResolve, onReject) {
    return this.execute().then(onResolve, onReject)
  }

  catch(onReject) {
    return this.execute().catch(onReject)
  }

  async insert(values) {
    return new Promise((resolve) => {
      const table = this.mockSupabase[this.tableName]
      const newItems = Array.isArray(values) ? values : [values]
      
      newItems.forEach(item => {
        if (!item.id) {
          item.id = `${this.tableName}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
        }
        if (!item.created_at) {
          item.created_at = new Date().toISOString()
        }
        if (!item.updated_at && this.tableName === 'products') {
          item.updated_at = new Date().toISOString()
        }
        table.push(item)
      })

      this.mockSupabase.saveToStorage(this.tableName, table)

      if (this.single) {
        resolve({
          data: newItems[0],
          error: null
        })
      } else {
        resolve({
          data: newItems,
          error: null
        })
      }
    })
  }

  async update(values) {
    return new Promise((resolve) => {
      const table = this.mockSupabase[this.tableName]
      let updated = []

      table.forEach((item, index) => {
        let matches = true
        this.filters.forEach(filter => {
          if (item[filter.column] !== filter.value) {
            matches = false
          }
        })

        if (matches) {
          if (this.tableName === 'products') {
            values.updated_at = new Date().toISOString()
          }
          table[index] = { ...item, ...values }
          updated.push(table[index])
        }
      })

      this.mockSupabase.saveToStorage(this.tableName, table)

      resolve({
        data: updated,
        error: null
      })
    })
  }

  async delete() {
    return new Promise((resolve) => {
      const table = this.mockSupabase[this.tableName]
      const originalLength = table.length

      this.filters.forEach(filter => {
        for (let i = table.length - 1; i >= 0; i--) {
          if (table[i][filter.column] === filter.value) {
            table.splice(i, 1)
          }
        }
      })

      this.mockSupabase.saveToStorage(this.tableName, table)

      resolve({
        data: null,
        error: originalLength > table.length ? null : { message: 'No rows deleted' }
      })
    })
  }
}

// Export mock instance
const mockSupabaseInstance = new MockSupabase()

// Make it work like the real Supabase client
const mockClient = {
  from: (table) => {
    const tableInstance = new MockTable(mockSupabaseInstance, table)
    return tableInstance
  },
  auth: mockSupabaseInstance.auth,
  storage: mockSupabaseInstance.storage
}

export default mockClient

