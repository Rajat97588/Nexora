// import { useRef, useState } from 'react'

// function FilePicker({ title, hint, badge, tone, accept, buttonLabel, file, onSelect }) {
//   const inputRef = useRef(null)

//   const pick = (selected) => {
//     if (selected) onSelect(selected)
//   }

//   return (
//     <div
//       className="picker"
//       onDragOver={(e) => e.preventDefault()}
//       onDrop={(e) => {
//         e.preventDefault()
//         pick(e.dataTransfer.files[0])
//       }}
//     >
//       <span className={`file-icon ${tone}`} aria-hidden="true">
//         {badge}
//       </span>
//       <div className="picker-body">
//         <p className="picker-title">
//           {title} <span className="required">*</span>
//         </p>
//         <p className="picker-hint">{file ? file.name : hint}</p>
//         <button type="button" className="browse" onClick={() => inputRef.current.click()}>
//           {buttonLabel}
//         </button>
//         <input
//           ref={inputRef}
//           type="file"
//           accept={accept}
//           hidden
//           onChange={(e) => pick(e.target.files[0])}
//         />
//       </div>
//     </div>
//   )
// }

// function UploadCard() {
//   const [pdf, setPdf] = useState(null)
//   const [excel, setExcel] = useState(null)
//   const [message, setMessage] = useState(null)

//   const select = (setter, extension) => (file) => {
//     if (!file.name.toLowerCase().endsWith(extension)) {
//       setter(null)
//       setMessage({ type: 'error', text: `Please select a ${extension} file.` })
//       return
//     }
//     setter(file)
//     setMessage(null)
//   }

//   const handleUpload = () => {
//     if (!pdf || !excel) {
//       setMessage({ type: 'error', text: 'Select both the PDF and the Excel file.' })
//       return
//     }
//     // TODO: send pdf and excel to the backend API
//     setMessage({ type: 'ok', text: 'Both files are ready. Upload API is not connected yet.' })
//   }

//   return (
//     <section className="card">
//       <h2>
//         <span className="step">1</span>
//         Upload New Book
//       </h2>

//       <div className="upload-row">
//         <FilePicker
//           title="Original Book (PDF)"
//           hint="Select the source PDF file"
//           badge="PDF"
//           tone="pdf"
//           accept=".pdf"
//           buttonLabel="Browse PDF"
//           file={pdf}
//           onSelect={select(setPdf, '.pdf')}
//         />
//         <FilePicker
//           title="Mapping Workbook (Excel)"
//           hint="Select the book mapping file (.xlsx)"
//           badge="X"
//           tone="excel"
//           accept=".xlsx"
//           buttonLabel="Browse Excel"
//           file={excel}
//           onSelect={select(setExcel, '.xlsx')}
//         />
//         <button type="button" className="upload-btn" onClick={handleUpload}>
//           Upload &amp; Validate
//         </button>
//       </div>

//       {message && (
//         <p className={`message ${message.type}`} role="status">
//           {message.text}
//         </p>
//       )}
//     </section>
//   )
// }

// export default UploadCard

import { useRef, useState } from 'react'
import { uploadBook } from './services/apiService.js'

function FilePicker({ title, hint, badge, tone, accept, buttonLabel, file, onSelect }) {
  const inputRef = useRef(null)

  const pick = (selected) => {
    if (selected) onSelect(selected)
  }

  return (
    <div
      className="picker"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault()
        pick(e.dataTransfer.files[0])
      }}
    >
      <span className={`file-icon ${tone}`} aria-hidden="true">
        {badge}
      </span>
      <div className="picker-body">
        <p className="picker-title">
          {title} <span className="required">*</span>
        </p>
        <p className="picker-hint">{file ? file.name : hint}</p>
        <button type="button" className="browse" onClick={() => inputRef.current.click()}>
          {buttonLabel}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          hidden
          onChange={(e) => pick(e.target.files[0])}
        />
      </div>
    </div>
  )
}

function UploadCard({ onUploaded }) {
  const [pdf, setPdf] = useState(null)
  const [excel, setExcel] = useState(null)
  const [message, setMessage] = useState(null)
  const [uploading, setUploading] = useState(false)

  const select = (setter, extension) => (file) => {
    if (!file.name.toLowerCase().endsWith(extension)) {
      setter(null)
      setMessage({ type: 'error', text: `Please select a ${extension} file.` })
      return
    }
    setter(file)
    setMessage(null)
  }

  const handleUpload = async () => {
    if (!pdf || !excel) {
      setMessage({ type: 'error', text: 'Select both the PDF and the Excel file.' })
      return
    }

    setUploading(true)
    setMessage(null)
    onUploaded(null)

    try {
      const data = await uploadBook(pdf, excel)

      onUploaded(data.book)
      setMessage({
        type: 'ok',
        text: [data.message, ...(data.warnings ?? []).filter((w) => typeof w === 'string')].join(' '),
      })
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="card">
      <h2>
        <span className="step">1</span>
        Upload New Book
      </h2>

      <div className="upload-row">
        <FilePicker
          title="Original Book (PDF)"
          hint="Select the source PDF file"
          badge="PDF"
          tone="pdf"
          accept=".pdf"
          buttonLabel="Browse PDF"
          file={pdf}
          onSelect={select(setPdf, '.pdf')}
        />
        <FilePicker
          title="Mapping Workbook (Excel)"
          hint="Select the book mapping file (.xlsx)"
          badge="X"
          tone="excel"
          accept=".xlsx"
          buttonLabel="Browse Excel"
          file={excel}
          onSelect={select(setExcel, '.xlsx')}
        />
        <button type="button" className="upload-btn" onClick={handleUpload} disabled={uploading}>
          {uploading ? 'Uploading…' : 'Upload & Validate'}
        </button>
      </div>

      {message && (
        <p className={`message ${message.type}`} role="status">
          {message.text}
        </p>
      )}
    </section>
  )
}

export default UploadCard