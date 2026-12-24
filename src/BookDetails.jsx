



// import { useState } from 'react'
// import { downloadSubBook } from './services/apiService.js'

// const fileName = (path) => path?.split('/').pop() ?? '—'

// function saveFile(blob, name) {
//   const url = URL.createObjectURL(blob)
//   const link = document.createElement('a')
//   link.href = url
//   link.download = name
//   document.body.appendChild(link)
//   link.click()
//   link.remove()
//   setTimeout(() => URL.revokeObjectURL(url), 1000)
// }

// function DownloadButton({ bookId, book }) {
//   const [downloading, setDownloading] = useState(false)
//   const [error, setError] = useState(null)

//   const handleDownload = async () => {
//     setDownloading(true)
//     setError(null)

//     try {
//       const file = await downloadSubBook(bookId, book.mapping_id)
//       const fallbackName = book.final_pdf?.split(/[\\/]/).pop() || `${book.sub_book_code}.pdf`
//       saveFile(file.blob, file.fileName || fallbackName)
//     } catch (err) {
//       setError(err.message)
//     } finally {
//       setDownloading(false)
//     }
//   }

//   return (
//     <>
//       <button type="button" className="browse" onClick={handleDownload} disabled={downloading}>
//         {downloading ? 'Downloading…' : '↓ Download'}
//       </button>
//       {error && (
//         <p className="message error" role="alert">
//           {error}
//         </p>
//       )}
//     </>
//   )
// }

// function SubBookResults({ result, jobId, bookId }) {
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
//               <th>Download</th>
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
//                 <td>
//                   <DownloadButton bookId={bookId} book={book} />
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
import { generateSubBooks, getJobStatus } from './services/apiService.js'
import SubBookResults from './SubBookResults.jsx'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(value) {
  const date = new Date(/Z|[+-]\d\d:\d\d$/.test(value) ? value : `${value}Z`)
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  return `${date.getDate()}-${MONTHS[date.getMonth()]}-${date.getFullYear()} ${time}`
}

function StatIcon({ path }) {
  return (
    <span className="stat-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </span>
  )
}

function BookDetails({ book }) {
  const [generating, setGenerating] = useState(false)
  const [job, setJob] = useState(null)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState(null)

  const bookId = book.id ?? book.book_id

  const isFinished = job?.status === 'COMPLETED' || job?.status === 'FAILED'
  const inProgress = Boolean(job) && !isFinished
  const showResults = job?.status === 'COMPLETED' && Boolean(job.result)

  const loadStatus = async (jobId) => {
    const status = await getJobStatus(jobId)
    setJob(status)
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setError(null)

    try {
      await loadStatus(job.job_id)
    } catch (err) {
      setError(err.message)
    } finally {
      setRefreshing(false)
    }
  }

  const handleGenerate = async () => {
    setGenerating(true)
    setError(null)
    setJob(null)

    try {
      const created = await generateSubBooks(bookId)
      setJob(created)
      await loadStatus(created.job_id)
    } catch (err) {
      setError(err.message)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <section className="card">
      <div className="card-head">
        <h2>
          <span className="step">2</span>
          Source Book Details
        </h2>
        <span className="uploaded-badge">✓ Uploaded</span>
      </div>

      <div className="book-summary">
        <span className="book-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 6c-2-1.5-5-2-9-1v13c4-1 7-.5 9 1 2-1.5 5-2 9-1V5c-4-1-7-.5-9 1zm0 0v13" />
          </svg>
        </span>
        <div className="book-heading">
          <span className="label">Book Title</span>
          <p className="book-title">{book.book_title}</p>
        </div>
      </div>

      <div className="stats">
        <div className="stat">
          <StatIcon path="M4 5v14M8 5v14M12 5v14M16 5v14M20 5v14" />
          <dl>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </dl>
        </div>
        <div className="stat">
          <StatIcon path="M7 3h7l5 5v13H7zM14 3v5h5" />
          <dl>
            <dt>Total Pages</dt>
            <dd>{book.total_pages}</dd>
          </dl>
        </div>
        <div className="stat">
          <StatIcon path="M5 5h14v15H5zM5 10h14M9 3v4M15 3v4" />
          <dl>
            <dt>Upload Date</dt>
            <dd>{formatDate(book.created_at)}</dd>
          </dl>
        </div>
        <button type="button" className="generate-btn" onClick={handleGenerate} disabled={generating || inProgress}>
          {generating || inProgress ? 'Generating…' : 'Generate Sub Books'}
        </button>
      </div>

      {error && (
        <p className="message error" role="status">
          {error}
        </p>
      )}

      {job && !showResults && (
        <div className="job-panel" role="status">
          <div className="job-head">
            <p className="job-message">{job.current_step ?? job.result?.message ?? job.message}</p>
            <div className="job-actions">
              <span className={`status ${job.status?.toLowerCase()}`}>{job.status}</span>
              {!isFinished && (
                <button type="button" className="browse" onClick={handleRefresh} disabled={refreshing || generating}>
                  {refreshing ? 'Refreshing…' : '↻ Refresh'}
                </button>
              )}
            </div>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={job.progress ?? 0}
          >
            <span style={{ width: `${job.progress ?? 0}%` }} />
          </div>
          <p className="job-meta">
            Job ID <strong>{job.job_id}</strong> · Progress <strong>{job.progress ?? 0}%</strong>
          </p>
          {job.error && (
            <p className="message error">
              {typeof job.error === 'string' ? job.error : JSON.stringify(job.error)}
            </p>
          )}
        </div>
      )}

      {showResults && <SubBookResults result={job.result} jobId={job.job_id} bookId={bookId} />}
    </section>
  )
}

export default BookDetails