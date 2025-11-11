import Papa from 'papaparse'

export const exportToCSV = (data, filename) => {
  const csv = Papa.unparse(data)
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')
  const url = URL.createObjectURL(blob)
  
  link.setAttribute('href', url)
  link.setAttribute('download', filename)
  link.style.visibility = 'hidden'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

export const importFromCSV = (file) => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      complete: (results) => {
        resolve(results.data)
      },
      error: (error) => {
        reject(error)
      }
    })
  })
}

export const parseProductCSV = (csvData) => {
  return csvData.map((row) => ({
    name: row.name || row.Name || '',
    category: row.category || row.Category || '',
    price: parseFloat(row.price || row.Price || 0),
    stock: parseInt(row.stock || row.Stock || 0),
    description: row.description || row.Description || '',
    image_url: row.image_url || row['Image URL'] || '',
  })).filter((product) => product.name) // Filter out empty rows
}

