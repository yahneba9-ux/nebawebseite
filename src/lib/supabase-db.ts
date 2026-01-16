import { supabase } from './supabase'

// Helper functions for Supabase operations
export const supabaseDb = {
  // Users
  async getUsers() {
    const { data, error } = await supabase
      .from('User')
      .select('*')
    return { data, error }
  },

  async createUser(userData: any) {
    const { data, error } = await supabase
      .from('User')
      .insert(userData)
      .select()
    return { data, error }
  },

  // Categories
  async getCategories() {
    const { data, error } = await supabase
      .from('Category')
      .select('*')
      .eq('isActive', true)
      .order('name')
    return { data, error }
  },

  async createCategory(categoryData: any) {
    const { data, error } = await supabase
      .from('Category')
      .insert(categoryData)
      .select()
    return { data, error }
  },

  // Products
  async getProducts(options: {
    page?: number
    limit?: number
    category?: string
    search?: string
    sort?: string
    order?: 'asc' | 'desc'
  } = {}) {
    let query = supabase
      .from('Product')
      .select(`
        *,
        category:Category(*),
        reviews:Review(rating)
      `)
      .eq('status', 'ACTIVE')

    // Apply filters
    if (options.category) {
      query = query.eq('category.slug', options.category)
    }

    if (options.search) {
      query = query.or(`name.ilike.%${options.search}%,description.ilike.%${options.search}%,shortDesc.ilike.%${options.search}%`)
    }

    // Apply sorting
    if (options.sort) {
      query = query.order(options.sort, { ascending: options.order === 'asc' })
    } else {
      query = query.order('createdAt', { ascending: false })
    }

    // Apply pagination
    const page = options.page || 1
    const limit = options.limit || 12
    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await query
      .range(from, to)

    return {
      data: data?.map(product => ({
        ...product,
        averageRating: product.reviews?.length > 0
          ? product.reviews.reduce((sum: number, review: any) => sum + review.rating, 0) / product.reviews.length
          : 0,
        reviewCount: product.reviews?.length || 0,
        reviews: undefined
      })) || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        pages: Math.ceil((count || 0) / limit)
      },
      error
    }
  },

  async createProduct(productData: any) {
    const { data, error } = await supabase
      .from('Product')
      .insert(productData)
      .select(`
        *,
        category:Category(*)
      `)
    return { data, error }
  },

  async updateProduct(id: string, productData: any) {
    const { data, error } = await supabase
      .from('Product')
      .update(productData)
      .eq('id', id)
      .select()
    return { data, error }
  },

  async deleteProduct(id: string) {
    const { data, error } = await supabase
      .from('Product')
      .delete()
      .eq('id', id)
    return { data, error }
  },

  // Orders
  async getOrders() {
    const { data, error } = await supabase
      .from('Order')
      .select(`
        *,
        user:User(id, name, email),
        items:OrderItem(*, product:Product(*))
      `)
      .order('createdAt', { ascending: false })
    return { data, error }
  },

  async createOrder(orderData: any) {
    const { data, error } = await supabase
      .from('Order')
      .insert(orderData)
      .select()
    return { data, error }
  },

  // Cart Items
  async getCartItems(userId: string) {
    const { data, error } = await supabase
      .from('CartItem')
      .select(`
        *,
        product:Product(*)
      `)
      .eq('userId', userId)
    return { data, error }
  },

  async addToCart(userId: string, productId: string, quantity: number) {
    // Check if item already exists
    const { data: existing } = await supabase
      .from('CartItem')
      .select('*')
      .eq('userId', userId)
      .eq('productId', productId)
      .single()

    if (existing) {
      // Update quantity
      const { data, error } = await supabase
        .from('CartItem')
        .update({ quantity: existing.quantity + quantity })
        .eq('userId', userId)
        .eq('productId', productId)
        .select()
      return { data, error }
    } else {
      // Create new cart item
      const { data, error } = await supabase
        .from('CartItem')
        .insert({ userId, productId, quantity })
        .select()
      return { data, error }
    }
  },

  async updateCartItem(userId: string, productId: string, quantity: number) {
    if (quantity <= 0) {
      const { data, error } = await supabase
        .from('CartItem')
        .delete()
        .eq('userId', userId)
        .eq('productId', productId)
      return { data, error }
    } else {
      const { data, error } = await supabase
        .from('CartItem')
        .update({ quantity })
        .eq('userId', userId)
        .eq('productId', productId)
        .select()
      return { data, error }
    }
  },

  async removeFromCart(userId: string, productId: string) {
    const { data, error } = await supabase
      .from('CartItem')
      .delete()
      .eq('userId', userId)
      .eq('productId', productId)
    return { data, error }
  },

  async clearCart(userId: string) {
    const { data, error } = await supabase
      .from('CartItem')
      .delete()
      .eq('userId', userId)
    return { data, error }
  }
}