export async function uploadBook(pdfFile, excelFile) {
  const body = new FormData()
  body.append('pdf_file', pdfFile)
  body.append('excel_file', excelFile)

  const response = await fetch('/api/v1/books/upload', { method: 'POST', body })
  const data = await response.json().catch(() => null)

  if (!response.ok || !data?.book) {
    const detail = typeof data?.detail === 'string' ? data.detail : data?.message
    throw new Error(detail || `Upload failed (${response.status}).`)
  }

  return data
}