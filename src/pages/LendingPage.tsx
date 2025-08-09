import { useEffect, useState } from 'react'
import { getAllLendings, lendBook, returnBook } from '../services/lendingService'
import { getAllBooks } from '../services/bookService'
import { getAllReaders } from '../services/readerService'
import toast from 'react-hot-toast'
import type { Lending, LendingData } from '../type/Lending.ts'
import type { Reader } from '../type/Reader.ts'
import type { Book } from '../type/Book.ts'
import type { Contact } from 'lucide-react'

const LendingPage = () => {
  const [lendings, setLendings] = useState<Lending[]>([])
  const [books, setBooks] = useState<Book[]>([])
  const [readers, setReaders] = useState<Reader[]>([])
  const [selectedBook, setSelectedBook] = useState('')
  const [selectedReader, setSelectedReader] = useState('')
  const [borrowDate, setBorrowDate] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchAll()
  }, [])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [lendingData, bookData, readerData] = await Promise.all([
        getAllLendings(),
        getAllBooks(),
        getAllReaders()
      ])
      setLendings(lendingData)
      setBooks(bookData)
      setReaders(readerData)
    } catch (err) {
      toast.error('❌ Failed to load data')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const handleLend = async () => {
    if (!selectedBook || !selectedReader) {
      toast.error('Please select book and reader')
      return
    }

    const data: LendingData = {
      book: selectedBook,
      reader: selectedReader,
      borrowDate: new Date(borrowDate || new Date()),
      dueDate: new Date(dueDate || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)),
      status: 'borrowed'
    }

    try {
      const newLending = await lendBook(data)
      toast.success('✅ Book lent successfully!')
      setLendings((prev) => [newLending, ...prev])
      setSelectedBook('')
      setSelectedReader('')
      setBorrowDate('')
      setDueDate('')
    } catch (err) {
      toast.error('❌ Lending failed')
      console.error(err)
    }
  }

  const handleReturn = async (lendingId: string) => {
    try {
      await returnBook(lendingId)
      toast.success('✅ Book returned')
      fetchAll()
    } catch (err) {
      toast.error('❌ Return failed')
      console.error(err)
    }
  }

  const getBookTitle = (book: Lending['book']) =>
    typeof book === 'string' ? book : book.title

  const getReaderDetails = (reader: Lending['reader']) => {
    if (typeof reader === 'string') return { name: reader, membershipId: '', phone: '' }
    return reader
  }

  return (
    <div className="p-6 max-w-7xl mx-auto text-white bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 border-b border-gray-700 pb-2">📚 Lending Management</h1>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg mb-10">
        <h2 className="text-xl font-semibold mb-4">➕ Lend a Book</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-medium">Book</label>
            <select value={selectedBook} onChange={(e) => setSelectedBook(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 text-white">
              <option value="">Select Book</option>
              {books.map((book) => (
                <option key={book._id} value={book._id}>{book.title}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Reader</label>
            <select value={selectedReader} onChange={(e) => setSelectedReader(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 text-white">
              <option value="">Select Reader</option>
              {readers.map((reader) => (
                <option key={reader._id} value={reader._id}>{reader.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Borrow Date</label>
            <input type="date" value={borrowDate} onChange={(e) => setBorrowDate(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 text-white" />
          </div>
          <div>
            <label className="block mb-1 font-medium">Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full p-3 rounded-xl bg-gray-700 text-white" />
          </div>
        </div>
        <button
          onClick={handleLend}
          className="mt-6 px-6 py-3 bg-purple-700 hover:bg-purple-800 text-white rounded-xl font-semibold"
        >
          📖 Lend Book
        </button>
      </div>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">📄 Lending Records</h2>
        {loading ? (
          <p>Loading...</p>
        ) : lendings.length === 0 ? (
          <p>No lendings available.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-gray-300 uppercase bg-gray-700">
                <tr>
                  <th className="px-4 py-2">#</th>
                  <th className="px-4 py-2">Book</th>
                  <th className="px-4 py-2">Reader</th>
                  <th className="px-4 py-2">Membership ID</th>
                  <th className="px-4 py-2">Borrowed</th>
                  <th className="px-4 py-2">Due</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody className="text-white">
                {lendings.map((lending, idx) => {
                  const readerDetails = getReaderDetails(lending.reader)
                  return (
                    <tr key={lending._id} className="border-b border-gray-700">
                      <td className="px-4 py-3">{idx + 1}</td>
                      <td className="px-4 py-3">{getBookTitle(lending.book)}</td>
                      <td className="px-4 py-3">{readerDetails.name}</td>
                      <td className="px-4 py-3">{'membershipId' in readerDetails ? readerDetails.membershipId : '-'}</td>
                      <td className="px-4 py-3">{new Date(lending.borrowDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{new Date(lending.dueDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-white text-xs font-medium ${
                          lending.status === 'borrowed' ? 'bg-yellow-500' : 'bg-green-600'
                        }`}>
                          {lending.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {lending.status === 'borrowed' && (
                          <button
                            onClick={() => handleReturn(lending._id!)}
                            className="px-3 py-1 bg-green-700 hover:bg-green-800 text-white rounded"
                          >
                            Return
                          </button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default LendingPage
