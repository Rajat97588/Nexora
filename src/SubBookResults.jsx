


// const fileName = (path) => path?.split('/').pop() ?? '—'

// function SubBookResults({ result, jobId }) {
//   const { generated = [], failed = [], report } = result

//   const summary = [
//     ['Total sub books', result.total_sub_books],
//     ['Generated', result.generated_count],
//     ['Failed', result.failed_count],
//     ['Needs boundary review', result.needs_boundary_review_count],
//   ]

//   return (
//     <div className="results">
//       <div className="results-head">
//         <h3>Generated Sub Books</h3>
//         <span className="uploaded-badge">
//           {result.generated_count} of {result.total_sub_books} generated
//         </span>
//       </div>

//       <dl className="summary">
//         {summary.map(([label, value]) => (
//           <div key={label}>
//             <dt>{label}</dt>
//             <dd>{value ?? 0}</dd>
//           </div>
//         ))}
//       </dl>

//       <div className="table-wrap">
//         <table className="sub-books">
//           <thead>
//             <tr>
//               <th>Sub book</th>
//               <th>Pages</th>
//               <th>Source pages</th>
//               <th>Bookmarks</th>
//               <th>Replacements</th>
//               <th>Status</th>
//             </tr>
//           </thead>
//           <tbody>
//             {generated.map((book) => (
//               <tr key={book.mapping_id}>
//                 <td className="sub-book-name">
//                   <span className="label">{book.sub_book_code}</span>
//                   <strong>{book.sub_book_title}</strong>
//                   <small>{fileName(book.final_pdf)}</small>
//                 </td>
//                 <td>{book.pages}</td>
//                 <td>{book.source_page_ranges?.map((range) => range.join('–')).join(', ')}</td>
//                 <td>{book.bookmark_count}</td>
//                 <td>{book.replacements?.length ?? 0}</td>
//                 <td>
//                   <span className={`status ${book.status?.toLowerCase()}`}>{book.status}</span>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>

//       {failed.map((item, index) => (
//         <p key={index} className="message error">
//           {typeof item === 'string' ? item : [item.sub_book_title, item.message].filter(Boolean).join(': ')}
//         </p>
//       ))}

//       <p className="job-meta file-name">
//         Job ID <strong>{jobId}</strong>
//         {report?.report_path && (
//           <>
//             {' '}· Mapping report <strong>{fileName(report.report_path)}</strong>
//           </>
//         )}
//       </p>
//     </div>
//   )
// }

// export default SubBookResults


import { useState } from 'react'
import { downloadSubBook } from './services/apiService.js'

const fileName = (path) => path?.split('/').pop() ?? '—'

function saveFile(blob, name) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function DownloadButton({ bookId, book }) {
  const [downloading, setDownloading] = useState(false)
  const [error, setError] = useState(null)

  const handleDownload = async () => {
    setDownloading(true)
    setError(null)

    try {
      const file = await downloadSubBook(bookId, book.mapping_id)
      const fallbackName = book.final_pdf?.split(/[\\/]/).pop() || `${book.sub_book_code}.pdf`
      saveFile(file.blob, file.fileName || fallbackName)
    } catch (err) {
      setError(err.message)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <>
      <button type="button" className="browse" onClick={handleDownload} disabled={downloading}>
        {downloading ? 'Downloading…' : '↓ Download'}
      </button>
      {error && (
        <p className="message error" role="alert">
          {error}
        </p>
      )}
    </>
  )
}

function SubBookResults({ result, jobId, bookId }) {
  const { generated = [], failed = [], report } = result

  const summary = [
    ['Total sub books', result.total_sub_books],
    ['Generated', result.generated_count],
    ['Failed', result.failed_count],
    ['Needs boundary review', result.needs_boundary_review_count],
  ]

  return (
    <div className="results">
      <div className="results-head">
        <h3>Generated Sub Books</h3>
        <span className="uploaded-badge">
          {result.generated_count} of {result.total_sub_books} generated
        </span>
      </div>

      <dl className="summary">
        {summary.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value ?? 0}</dd>
          </div>
        ))}
      </dl>

      <div className="table-wrap">
        <table className="sub-books">
          <thead>
            <tr>
              <th>Sub book</th>
              <th>Pages</th>
              <th>Source pages</th>
              <th>Bookmarks</th>
              <th>Replacements</th>
              <th>Status</th>
              <th>Download</th>
            </tr>
          </thead>
          <tbody>
            {generated.map((book) => (
              <tr key={book.mapping_id}>
                <td className="sub-book-name">
                  <span className="label">{book.sub_book_code}</span>
                  <strong>{book.sub_book_title}</strong>
                  <small>{fileName(book.final_pdf)}</small>
                </td>
                <td>{book.pages}</td>
                <td>{book.source_page_ranges?.map((range) => range.join('–')).join(', ')}</td>
                <td>{book.bookmark_count}</td>
                <td>{book.replacements?.length ?? 0}</td>
                <td>
                  <span className={`status ${book.status?.toLowerCase()}`}>{book.status}</span>
                </td>
                <td>
                  <DownloadButton bookId={bookId} book={book} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {failed.map((item, index) => (
        <p key={index} className="message error">
          {typeof item === 'string' ? item : [item.sub_book_title, item.message].filter(Boolean).join(': ')}
        </p>
      ))}

      <p className="job-meta file-name">
        Job ID <strong>{jobId}</strong>
        {report?.report_path && (
          <>
            {' '}· Mapping report <strong>{fileName(report.report_path)}</strong>
          </>
        )}
      </p>
    </div>
  )
}

export default SubBookResults