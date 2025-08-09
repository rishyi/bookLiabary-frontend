import React, { useEffect, useState } from "react";
import { MdAdd, MdEdit, MdDelete } from "react-icons/md";
import toast from "react-hot-toast";
import axios from "axios";
import { MoonLoader } from "react-spinners";

import {
  addReader,
  deleteReader,
  getAllReaders,
  updateReader,
} from "../services/readerService.ts";
import type { Reader } from "../type/Reader.ts";
import Dialog from "../components/Dialog.tsx";
import ReaderForm from "../components/forms/ReaderForm.tsx";

const ReadersPage: React.FC = () => {
  const [readers, setReaders] = useState<Reader[]>([]);
  const [isReadersLoading, setIsReadersLoading] = useState(false);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedReader, setSelectedReader] = useState<Reader | null>(null);

  const fetchAllReaders = async () => {
    try {
      setIsReadersLoading(true);
      const result = await getAllReaders();
      setReaders(result);
    } catch (error) {
      toast.error(
        axios.isAxiosError(error) ? error.message : "Something went wrong"
      );
    } finally {
      setIsReadersLoading(false);
    }
  };

  useEffect(() => {
    fetchAllReaders();
  }, []);

  const handleAddReader = () => {
    setSelectedReader(null);
    setIsAddDialogOpen(true);
  };

  const handleEditReader = (reader: Reader) => {
    setSelectedReader(reader);
    setIsEditDialogOpen(true);
  };

  const handleDeleteReader = (id: string) => {
    const reader = readers.find((r) => r._id === id) ?? null;
    setSelectedReader(reader);
    setIsDeleteDialogOpen(true);
  };

  const handleFormSubmit = async (readerData: Omit<Reader, "_id">) => {
    try {
      if (selectedReader) {
        const updated = await updateReader(selectedReader._id, readerData);
        setReaders((prev) =>
          prev.map((r) => (r._id === selectedReader._id ? updated : r))
        );
        toast.success("Reader updated successfully.");
        setIsEditDialogOpen(false);
      } else {
        const newReader = await addReader(readerData);
        setReaders((prev) => [...prev, newReader]);
        toast.success("Reader added successfully.");
        setIsAddDialogOpen(false);
      }
    } catch (error) {
      toast.error(
        axios.isAxiosError(error) ? error.message : "Something went wrong"
      );
    } finally {
      setSelectedReader(null);
    }
  };

  const confirmDelete = async () => {
    if (!selectedReader) return;
    try {
      await deleteReader(selectedReader._id);
      setReaders((prev) => prev.filter((r) => r._id !== selectedReader._id));
      toast.success("Reader deleted successfully.");
    } catch (error) {
      toast.error(
        axios.isAxiosError(error) ? error.message : "Something went wrong"
      );
    } finally {
      setIsDeleteDialogOpen(false);
      setSelectedReader(null);
    }
  };

  const cancelDialog = () => {
    setIsAddDialogOpen(false);
    setIsEditDialogOpen(false);
    setIsDeleteDialogOpen(false);
    setSelectedReader(null);
  };

  if (isReadersLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-tr from-[#121212] via-[#1c1c2e] to-[#2a2a42]">
        <MoonLoader color="#7f5af0" size={60} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#121212] via-[#1c1c2e] to-[#2a2a42] p-8 text-gray-200">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-extrabold tracking-wide text-indigo-400 drop-shadow-lg">
            Readers
          </h1>
          <button
            onClick={handleAddReader}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition text-white px-5 py-3 rounded-xl shadow-lg font-semibold"
          >
            <MdAdd size={24} />
            Add Reader
          </button>
        </div>

        {/* Readers Grid */}
        {readers.length === 0 ? (
          <p className="text-center text-gray-400 mt-20 text-xl">
            No readers found. Add some to get started.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {readers.map((reader) => (
              <div
                key={reader._id}
                className="bg-gradient-to-br from-[#1f1f3f] to-[#12122a] p-6 rounded-3xl shadow-lg border border-indigo-700 hover:scale-[1.03] transition-transform duration-300"
              >
                <h2 className="text-2xl font-bold mb-3 text-indigo-300">{reader.name}</h2>
                <p className="mb-1">
                  <span className="font-semibold text-indigo-400">Email:</span> {reader.email}
                </p>
                <p className="mb-1">
                  <span className="font-semibold text-indigo-400">Phone:</span>{" "}
                  {reader.contact ?? <em className="text-gray-500">N/A</em>}
                </p>
                <p>
                  <span className="font-semibold text-indigo-400">Membership:</span>{" "}
                  {reader.membershipId ?? <em className="text-gray-500">N/A</em>}
                </p>
                <div className="flex mt-6 gap-4">
                  <button
                    onClick={() => handleEditReader(reader)}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 transition duration-200"
                  >
                    <MdEdit className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">Edit</span>
                  </button>
                  <button
                    onClick={() => handleDeleteReader(reader._id)}
                    className="flex items-center gap-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 transition duration-200"
                  >
                    <MdDelete className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Reader Dialog */}
        <Dialog
          isOpen={isAddDialogOpen}
          onCancel={cancelDialog}
          onConfirm={() => {
            const form = document.querySelector("form") as HTMLFormElement;
            if (form) form.requestSubmit();
          }}
          title="Add New Reader"
        >
          <ReaderForm onSubmit={handleFormSubmit} />
        </Dialog>

        {/* Edit Reader Dialog */}
        <Dialog
          isOpen={isEditDialogOpen}
          onCancel={cancelDialog}
          onConfirm={() => {
            const form = document.querySelector("form") as HTMLFormElement;
            if (form) form.requestSubmit();
          }}
          title="Edit Reader"
        >
          <ReaderForm reader={selectedReader} onSubmit={handleFormSubmit} />
        </Dialog>

        {/* Delete Reader Dialog */}
        <Dialog
          isOpen={isDeleteDialogOpen}
          onCancel={cancelDialog}
          onConfirm={confirmDelete}
          title="Delete Reader"
        >
          <p className="text-red-400">
            Are you sure you want to delete{" "}
            <strong className="text-red-600">{selectedReader?.name}</strong>? This
            action cannot be undone.
          </p>
        </Dialog>
      </div>
    </div>
  );
};

export default ReadersPage;
