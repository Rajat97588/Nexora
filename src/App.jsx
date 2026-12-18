


// import Sidebar from './Sidebar.jsx'
// import UploadCard from './UploadCard.jsx'
// import './App.css'

// function App() {
//   return (
//     <div className="layout">
//       <Sidebar />
//       <div className="content">
//         <header className="topbar">
//           <div>
//             <h1>Book Processing</h1>
//             <p>Upload source books, manage mappings and generate sub-books.</p>
//           </div>
//           <div className="top-actions">
//             <button type="button" className="help" aria-label="Help">?</button>
//             <span className="avatar">A</span>
//           </div>
//         </header>
//         <main>
//           <UploadCard />
//         </main>
//       </div>
//     </div>
//   )
// }

// export default App


import { useState } from 'react'
import Sidebar from './Sidebar.jsx'
import UploadCard from './UploadCard.jsx'
import BookDetails from './BookDetails.jsx'
import './App.css'

function App() {
  const [book, setBook] = useState(null)

  return (
    <div className="layout">
      <Sidebar />
      <div className="content">
        <header className="topbar">
          <div>
            <h1>Book Processing</h1>
            <p>Upload source books, manage mappings and generate sub-books.</p>
          </div>
        </header>
        <main>
          <UploadCard onUploaded={setBook} />
          {book && <BookDetails book={book} />}
        </main>
      </div>
    </div>
  )
}

export default App