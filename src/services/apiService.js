

// async function readJson(response) {
//   return response.json().catch(() => null)
// }

// function errorMessage(data, fallback) {
//   const detail = typeof data?.detail === 'string' ? data.detail : data?.message
//   return detail || fallback
// }

// export async function uploadBook(pdfFile, excelFile) {
//   const body = new FormData()
//   body.append('pdf_file', pdfFile)
//   body.append('excel_file', excelFile)

//   const response = await fetch('/api/v1/books/upload', { method: 'POST', body })
//   const data = await readJson(response)

//   if (!response.ok || !data?.book) {
//     throw new Error(errorMessage(data, `Upload failed (${response.status}).`))
//   }

//   return data
// }

// export async function generateSubBooks(bookId) {
//   const response = await fetch(`/api/v1/books/${bookId}/generate`, { method: 'POST' })
//   const data = await readJson(response)

//   if (!response.ok || !data?.job_id) {
//     throw new Error(errorMessage(data, `Sub-book generation failed (${response.status}).`))
//   }

//   return data
// }

// export async function getJobStatus(jobId) {
//   const response = await fetch(`/api/v1/books/jobs/${jobId}`, { cache: 'no-store' })
//   const data = await readJson(response)

//   if (!response.ok || !data?.status) {
//     throw new Error(errorMessage(data, `Could not fetch job status (${response.status}).`))
//   }

//   return data
// }

async function readJson(response) {
  return response.json().catch(() => null)
}

function errorMessage(data, fallback) {
  const detail = typeof data?.detail === 'string' ? data.detail : data?.message
  return detail || fallback
}

export async function uploadBook(pdfFile, excelFile) {
  const body = new FormData()
  body.append('pdf_file', pdfFile)
  body.append('excel_file', excelFile)

  const response = await fetch('/api/v1/books/upload', { method: 'POST', body })
  const data = await readJson(response)

  if (!response.ok || !data?.book) {
    throw new Error(errorMessage(data, `Upload failed (${response.status}).`))
  }

  return data
}

export async function generateSubBooks(bookId) {
  const response = await fetch(`/api/v1/books/${bookId}/generate`, { method: 'POST' })
  const data = await readJson(response)

  if (!response.ok || !data?.job_id) {
    throw new Error(errorMessage(data, `Sub-book generation failed (${response.status}).`))
  }

  return data
}

export async function getJobStatus(jobId) {
  const response = await fetch(`/api/v1/books/jobs/${jobId}`, { cache: 'no-store' })
  const data = await readJson(response)

  if (!response.ok || !data?.status) {
    throw new Error(errorMessage(data, `Could not fetch job status (${response.status}).`))
  }

  return data
}

export async function downloadSubBook(bookId, mappingId) {
  const response = await fetch('/api/v1/books/download', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ book_id: bookId, mapping_id: mappingId }),
  })

  if (!response.ok) {
    const data = await readJson(response)
    throw new Error(errorMessage(data, `Download failed (${response.status}).`))
  }

  const disposition = response.headers.get('Content-Disposition') ?? ''
  const encodedName = disposition.match(/filename\*=utf-8''([^;]+)/i)?.[1]
  const plainName = disposition.match(/filename="?([^";]+)"?/i)?.[1]

  return {
    blob: await response.blob(),
    fileName: encodedName ? decodeURIComponent(encodedName) : plainName,
  }
}