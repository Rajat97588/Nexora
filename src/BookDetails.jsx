const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDate(value) {
  const date = new Date(/Z|[+-]\d\d:\d\d$/.test(value) ? value : `${value}Z`)
  const time = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
  return `${date.getDate()}-${MONTHS[date.getMonth()]}-${date.getFullYear()} ${time}`
}

function BookDetails({ book }) {
  return (
    <section className="card">
      <div className="card-head">
        <h2>
          <span className="step">2</span>
          Source Book Details
        </h2>
        <span className="uploaded-badge">✓ Uploaded</span>
      </div>

      <div className="details">
        <span className="book-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 6c-2-1.5-5-2-9-1v13c4-1 7-.5 9 1 2-1.5 5-2 9-1V5c-4-1-7-.5-9 1zm0 0v13" />
          </svg>
        </span>
        <dl>
          <div className="detail-title">
            <dt>Book Title</dt>
            <dd>{book.book_title}</dd>
          </div>
          <div>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </div>
          <div>
            <dt>Total Pages</dt>
            <dd>{book.total_pages}</dd>
          </div>
          <div>
            <dt>Upload Date</dt>
            <dd>{formatDate(book.created_at)}</dd>
          </div>
          <div>
            <dt>Processing Status</dt>
            <dd>
              <span className="status">{book.processing_status}</span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default BookDetails