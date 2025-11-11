import jsPDF from 'jspdf'
import 'jspdf-autotable'

export const generateInvoice = async (orderData, isPOS = false) => {
  const doc = new jsPDF()
  
  // Company Info
  doc.setFontSize(20)
  doc.setTextColor(37, 99, 235) // Blue
  doc.text('Arham Stationary & Disposal', 105, 20, { align: 'center' })
  
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text('8-1-423/11, Teja Colony Main Rd, Alkapoor Twp Main Rd', 105, 28, { align: 'center' })
  doc.text('near 7 Tombs Road, Hyderabad, Telangana 500104', 105, 33, { align: 'center' })
  doc.text('Phone: 9533732344 | Email: irfanali55@gmail.com', 105, 38, { align: 'center' })
  
  // Invoice Details
  doc.setFontSize(16)
  doc.setTextColor(37, 99, 235)
  doc.text('INVOICE', 105, 50, { align: 'center' })
  
  doc.setFontSize(10)
  doc.setTextColor(0, 0, 0)
  doc.text(`Invoice No: ${orderData.invoice_no}`, 20, 60)
  doc.text(`Date: ${new Date(orderData.created_at || Date.now()).toLocaleDateString()}`, 20, 65)
  
  // Customer Details
  doc.setFontSize(12)
  doc.text('Bill To:', 20, 75)
  doc.setFontSize(10)
  doc.text(`Name: ${orderData.customer_name}`, 20, 82)
  if (orderData.phone) {
    doc.text(`Phone: ${orderData.phone}`, 20, 87)
  }
  if (orderData.address && !isPOS) {
    const addressLines = doc.splitTextToSize(`Address: ${orderData.address}`, 80)
    doc.text(addressLines, 20, 92)
  }
  
  // Table
  const items = orderData.items || []
  const tableData = items.map((item, index) => [
    index + 1,
    item.name,
    item.quantity,
    `₹${item.price.toFixed(2)}`,
    `₹${(item.price * item.quantity).toFixed(2)}`
  ])
  
  doc.autoTable({
    startY: orderData.address && !isPOS ? 105 : 95,
    head: [['#', 'Item', 'Qty', 'Price', 'Total']],
    body: tableData,
    theme: 'striped',
    headStyles: { fillColor: [37, 99, 235] },
    styles: { fontSize: 9 },
    columnStyles: {
      0: { cellWidth: 15 },
      1: { cellWidth: 80 },
      2: { cellWidth: 25 },
      3: { cellWidth: 35 },
      4: { cellWidth: 35 }
    }
  })
  
  // Totals
  const subtotal = orderData.total || items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const gst = subtotal * 0.18 // 18% GST
  const total = subtotal + gst
  
  const finalY = doc.lastAutoTable.finalY + 10
  
  doc.setFontSize(10)
  doc.text(`Subtotal: ₹${subtotal.toFixed(2)}`, 140, finalY, { align: 'right' })
  doc.text(`GST (18%): ₹${gst.toFixed(2)}`, 140, finalY + 5, { align: 'right' })
  doc.setFontSize(12)
  doc.setFont(undefined, 'bold')
  doc.text(`Total: ₹${total.toFixed(2)}`, 140, finalY + 12, { align: 'right' })
  
  // Payment Mode
  if (orderData.payment_mode) {
    doc.setFont(undefined, 'normal')
    doc.setFontSize(10)
    doc.text(`Payment Mode: ${orderData.payment_mode}`, 20, finalY + 20)
  }
  
  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text('Thank you for your business!', 105, doc.internal.pageSize.height - 20, { align: 'center' })
  
  return doc
}

export const generateInvoiceNumber = () => {
  const date = new Date()
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, '')
  const randomPart = Math.floor(Math.random() * 10000).toString().padStart(4, '0')
  return `INV-${datePart}-${randomPart}`
}

