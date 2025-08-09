import React, { useEffect, useState } from "react";
import { MdAdd } from "react-icons/md";
import toast from "react-hot-toast";
import axios from "axios";
import type { Book, BookData } from "../type/Book.ts";
import {
  addBook,
  deleteBook,
  getAllBooks,
  updateBook,
} from "../services/bookService.ts";
import BooksTable from "../components/tables/BooksTable.tsx";
import Dialog from "../components/Dialog.tsx";
import BookForm from "../components/forms/BookForm.tsx";

const BooksPage: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [isBooksLoading, setIsBooksLoading] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const fetchAllBooks = async () => {
    try {
      setIsBooksLoading(true);
      const data = await getAllBooks();
      setBooks(data);
    } catch (error) {
      toast.error(
        axios.isAxiosError(error) ? error.message : "Error fetching books"
      );
    } finally {
      setIsBooksLoading(false);
    }
  };

  useEffect(() => {
    fetchAllBooks();
  }, []);

  const handleAddBook = () => {
    setSelectedBook(null);
    setIsAddDialogOpen(true);
  };

  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setIsEditDialogOpen(true);
  };

  const handleDeleteBook = (book: Book) => {
    setSelectedBook(book);
    setIsDeleteDialogOpen(true);
  };

  const handleFormSubmit = async (bookData: BookData) => {
    if (selectedBook) {
      try {
        const updated = await updateBook(selectedBook._id, bookData);
        setBooks((prev) =>
          prev.map((b) => (b._id === selectedBook._id ? updated : b))
        );
        toast.success("Book updated!");
        setIsEditDialogOpen(false);
      } catch (error) {
        toast.error(axios.isAxiosError(error) ? error.message : "Update failed");
      }
    } else {
      try {
        const newBook = await addBook(bookData);
        setBooks((prev) => [...prev, newBook]);
        toast.success("Book added!");
        setIsAddDialogOpen(false);
      } catch (error) {
        toast.error(axios.isAxiosError(error) ? error.message : "Add failed");
      }
    }
    setSelectedBook(null);
  };

  const confirmDelete = async () => {
    if (!selectedBook) return;
    try {
      await deleteBook(selectedBook._id);
      setBooks((prev) => prev.filter((b) => b._id !== selectedBook._id));
      toast.success("Book deleted!");
    } catch (error) {
      toast.error(axios.isAxiosError(error) ? error.message : "Delete failed");
    } finally {
      setIsDeleteDialogOpen(false);
      setSelectedBook(null);
    }
  };

  const cancelDialog = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setIsDeleteDialogOpen(false);
    setSelectedBook(null);
  };

  if (isBooksLoading)
    return (
      <div className="flex justify-center items-center h-screen bg-[#0e0e10] text-white text-lg">
        Loading books...
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f0f1c] via-[#191825] to-[#101018] text-gray-200 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold text-white tracking-wide">BOOK MANAGE</h1>
          <button
            onClick={handleAddBook}
            className="flex items-center gap-2 bg-purple-700 hover:bg-purple-600 text-white font-semibold px-5 py-2 rounded-xl shadow-md transition duration-200"
          >
            <MdAdd size={22} />
            <span>Add Book</span>
          </button>
        </div>

        {/* Books Table */}
        <div className="backdrop-blur-sm bg-white/5 p-4 rounded-2xl shadow-lg border border-white/10">
          <BooksTable books={books} onEdit={handleEditBook} onDelete={handleDeleteBook} />
        </div>

        <Dialog
          isOpen={isAddDialogOpen}
          onCancel={cancelDialog}
          onConfirm={() => {
            const form = document.querySelector("form") as HTMLFormElement;
            if (form) form.requestSubmit();
          }}
          title="➕ Add New Book"
        >
          <BookForm onSubmit={handleFormSubmit} />
        </Dialog>

        {/* Edit Dialog */}
        <Dialog
          isOpen={isEditDialogOpen}
          onCancel={cancelDialog}
          onConfirm={() => {
            const form = document.querySelector("form") as HTMLFormElement;
            if (form) form.requestSubmit();
          }}
          title="✏️ Edit Book"
        >
          <BookForm book={selectedBook} onSubmit={handleFormSubmit} />
        </Dialog>

        {/* Delete Dialog */}
        <Dialog
          isOpen={isDeleteDialogOpen}
          onCancel={cancelDialog}
          onConfirm={confirmDelete}
          title="🗑️ Confirm Delete"
        >
          <p className="text-red-300">
            Are you sure you want to delete{" "}
            <span className="font-bold text-red-400">{selectedBook?.title}</span>?<br />
            This action <strong>cannot be undone.</strong>
          </p>
        </Dialog>
      </div>
    </div>
  );
};

export default BooksPage;
