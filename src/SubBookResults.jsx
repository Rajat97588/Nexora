// const fileName = (path) => path?.split('/').pop() ?? '—'

// function SubBookResults({ result }) {
//   const { generated = [], failed = [], report } = result

//   return (
//     <div className="results">
//       <div className="results-head">
//         <h3>Generated Sub Books</h3>
//         <span className="uploaded-badge">
//           {result.generated_count} of {result.total_sub_books} generated
//         </span>
//       </div>

//       <p className="job-meta">
//         ISBN <strong>{result.isbn}</strong> · Failed <strong>{result.failed_count}</strong> · Needs boundary
//         review <strong>{result.needs_boundary_review_count}</strong>
//       </p>

//       <ul className="sub-books">
//         {generated.map((book) => (
//           <li key={book.mapping_id} className="sub-book">
//             <div className="job-head">
//               <div>
//                 <span className="label">{book.sub_book_code}</span>
//                 <p className="book-title">{book.sub_book_title}</p>
//               </div>
//               <span className={`status ${book.status?.toLowerCase()}`}>{book.status}</span>
//             </div>
//             <p className="job-meta">
//               Pages <strong>{book.pages}</strong> · Bookmarks <strong>{book.bookmark_count}</strong> · Replacements{' '}
//               <strong>{book.replacements?.length ?? 0}</strong> · Source pages{' '}
//               <strong>{book.source_page_ranges?.map((range) => range.join('–')).join(', ')}</strong>
//             </p>
//             <p className="job-meta file-name">{fileName(book.final_pdf)}</p>
//           </li>
//         ))}
//       </ul>

//       {failed.map((item, index) => (
//         <p key={index} className="message error">
//           {typeof item === 'string' ? item : [item.sub_book_title, item.message].filter(Boolean).join(': ')}
//         </p>
//       ))}

//       {report?.report_path && (
//         <p className="job-meta file-name">
//           Mapping report: <strong>{fileName(report.report_path)}</strong>
//         </p>
//       )}
//     </div>
//   )
// }

// export default SubBookResults


const fileName = (path) => path?.split('/').pop() ?? '—'

function SubBookResults({ result, jobId }) {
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