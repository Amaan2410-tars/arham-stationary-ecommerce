import { useState, useEffect } from 'react'
import { supabase } from '../../lib/supabase'
import { Plus, Trash2, Search, Printer } from 'lucide-react'
import { generateInvoice, generateInvoiceNumber } from '../../utils/invoiceGenerator'
import toast from 'react-hot-toast'

const POS = () => {
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [customerName, setCustomerName] = useState('Walk-in Customer')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .gt('stock', 0)
        .order('name')

      if (error) throw error
      setProducts(data || [])
    } catch (error) {
      toast.error('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    if (existingItem) {
      if (existingItem.quantity >= product.stock) {
        toast.error('Insufficient stock')
        return
      }
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    const product = products.find(p => p.id === productId)
    if (quantity > product.stock) {
      toast.error('Insufficient stock')
      return
    }
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity }
        : item
    ))
  }

  const updatePrice = (productId, price) => {
    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, price: parseFloat(price) }
        : item
    ))
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Cart is empty')
      return
    }

    try {
      const invoiceNo = generateInvoiceNumber()
      const posSaleData = {
        customer_name: customerName,
        items: cart,
        total: subtotal, // Store subtotal, GST calculated in invoice
        invoice_no: invoiceNo,
        created_at: new Date().toISOString()
      }

      // Generate PDF
      const pdfDoc = await generateInvoice(posSaleData, true)

      // Convert PDF to blob and upload to Supabase Storage
      const pdfBlob = pdfDoc.output('blob')
      const fileName = `invoices/pos-${invoiceNo}.pdf`
      
      const { error: uploadError } = await supabase.storage
        .from('invoices')
        .upload(fileName, pdfBlob, {
          contentType: 'application/pdf',
          upsert: true
        })

      if (uploadError) {
        console.error('Upload error:', uploadError)
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('invoices')
        .getPublicUrl(fileName)

      // Save POS sale
      const { data: posSale, error: posError } = await supabase
        .from('pos_sales')
        .insert([
          {
            customer_name: customerName,
            items: cart,
            total: subtotal, // Store subtotal, GST calculated in invoice
            invoice_no: invoiceNo,
            pdf_url: urlData?.publicUrl || ''
          }
        ])
        .select()
        .single()

      if (posError) throw posError

      // Update product stock
      for (const item of cart) {
        const product = products.find(p => p.id === item.id)
        await supabase
          .from('products')
          .update({ stock: product.stock - item.quantity })
          .eq('id', item.id)
      }

      // Download PDF
      pdfDoc.save(`POS-Invoice-${invoiceNo}.pdf`)

      toast.success('Sale completed successfully!')
      setCart([])
      setCustomerName('Walk-in Customer')
      fetchProducts() // Refresh products to update stock
    } catch (error) {
      toast.error('Failed to complete sale')
      console.error(error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">POS Billing System</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Products List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
              {filteredProducts.map((product) => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  className="bg-gray-50 p-4 rounded-lg hover:bg-blue-50 transition text-left"
                >
                  <p className="font-semibold text-sm">{product.name}</p>
                  <p className="text-xs text-gray-600">{product.category}</p>
                  <p className="text-blue-600 font-bold mt-1">₹{product.price}</p>
                  <p className="text-xs text-gray-500">Stock: {product.stock}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cart */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Cart</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="border-b pb-2">
                  <div className="flex justify-between items-start mb-1">
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{item.name}</p>
                      <div className="flex gap-2 items-center mt-1">
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
                          className="w-16 px-2 py-1 border border-gray-300 rounded text-sm"
                          min="1"
                        />
                        <span className="text-sm">x</span>
                        <input
                          type="number"
                          value={item.price}
                          onChange={(e) => updatePrice(item.id, e.target.value)}
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                          step="0.01"
                        />
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold">₹{(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>

            {cart.length === 0 && (
              <p className="text-center text-gray-500 py-8">Cart is empty</p>
            )}

            <div className="border-t pt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span>₹{(subtotal * 0.18).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span>₹{(subtotal * 1.18).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={cart.length === 0}
              className={`w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition ${
                cart.length === 0
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              <Printer className="w-5 h-5" />
              Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default POS

