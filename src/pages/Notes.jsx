
import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from "../context/AuthContext";
import PageHeading from "../components/PageHeading";
import NoteForm from "../components/NoteForm";
import NoteItem from "../components/NoteItem";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import {
  Search,
  Plus,
  BookOpen,
  FileText,
  Sparkles,
  Loader2,
  X,
} from "lucide-react";

export default function Notes() {
  const { user } = useAuth();

  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");

  const fetchNotes = useCallback(async () => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const notesQuery = query(
        collection(db, "notes"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const snapshot = await getDocs(notesQuery);

      setNotes(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      );
    } catch (err) {
      setError(err.message || "Failed to load notes.");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchNotes();
  }, [fetchNotes]);

  const handleSaveNote = async ({ title, content }) => {
    if (!user) return;

    setError("");
    setStatusMessage("");
    setSaving(true);

    try {
      if (editingNote) {
        await updateDoc(doc(db, "notes", editingNote.id), {
          title,
          content,
        });

        setEditingNote(null);
        setStatusMessage("Your note has been updated successfully.");
      } else {
        await addDoc(collection(db, "notes"), {
          title,
          content,
          userId: user.uid,
          createdAt: serverTimestamp(),
        });

        setStatusMessage("Your new note has been created successfully.");
      }

      await fetchNotes();
    } catch (err) {
      setError(err.message || "Could not save note.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteNote = async (noteId) => {
    setError("");
    setStatusMessage("");

    try {
      await deleteDoc(doc(db, "notes", noteId));

      if (editingNote?.id === noteId) {
        setEditingNote(null);
      }

      setStatusMessage("Note deleted successfully.");
      await fetchNotes();
    } catch (err) {
      setError(err.message || "Could not delete note.");
    }
  };

  const filteredNotes = notes.filter((note) =>
    `${note.title || ""} ${note.content || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="relative min-h-screen space-y-8 overflow-hidden pb-12">

      {/* Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-200/30 blur-3xl" />

      {/* Heading */}
      <section className="relative">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <BookOpen className="h-3.5 w-3.5" />
              PERSONAL NOTE LIBRARY
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              My <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">Notes</span>
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Capture your thoughts, organize ideas, and keep learning.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border bg-white px-4 py-3 shadow-sm">
            <FileText className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-xl font-bold text-slate-900">
                {notes.length}
              </p>
              <p className="text-xs text-slate-500">Total Notes</p>
            </div>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 via-indigo-700 to-violet-700 p-6 text-white shadow-lg shadow-indigo-200/40">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />

        <div className="relative flex items-center justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-xs font-medium text-blue-100">
              <Sparkles className="h-4 w-4" />
              YOUR SPACE TO CREATE
            </div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Every thought deserves a place.
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              Keep your academic ideas organized in one place.
            </p>
          </div>
          <BookOpen className="hidden h-16 w-16 shrink-0 text-white/70 sm:block" />
        </div>
      </section>

      {/* Alerts */}
      {error && (
        <Alert variant="destructive" className="rounded-xl">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {statusMessage && (
        <Alert className="rounded-xl border-emerald-200 bg-emerald-50">
          <AlertTitle className="text-emerald-800">Success</AlertTitle>
          <AlertDescription className="text-emerald-700">
            {statusMessage}
          </AlertDescription>
        </Alert>
      )}

      {/* Create Note */}
      <section className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Plus className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              {editingNote ? "Edit Your Note" : "Create a New Note"}
            </h2>
            <p className="text-xs text-slate-500">
              {editingNote ? "Update your existing note." : "Write down something worth remembering."}
            </p>
          </div>
        </div>

        <NoteForm
          onSubmit={handleSaveNote}
          editingNote={editingNote}
          onCancelEdit={() => setEditingNote(null)}
          disabled={saving}
        />

        {saving && (
          <p className="mt-3 flex items-center gap-2 text-xs text-blue-600">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            Saving your note...
          </p>
        )}
      </section>

      {/* Notes Library */}
      <section className="relative">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Your Collection
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Browse and manage your personal notes.
            </p>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search your notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="rounded-2xl border bg-white py-16 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-blue-600" />
            <p className="mt-4 text-sm text-slate-500">
              Loading your notes...
            </p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              {search ? <Search className="h-8 w-8" /> : <BookOpen className="h-8 w-8" />}
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900">
              {search ? "No matching notes found" : "Your collection is empty"}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              {search
                ? "Try another search term to find your notes."
                : "Start creating notes and build your personal knowledge library."}
            </p>

            {search && (
              <Button
                variant="outline"
                className="mt-5 rounded-xl"
                onClick={() => setSearch("")}
              >
                Clear Search
              </Button>
            )}
          </div>
        ) : (
          <>
            <p className="mb-4 text-xs font-medium text-slate-400">
              SHOWING {filteredNotes.length} OF {notes.length} NOTES
            </p>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredNotes.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onEdit={setEditingNote}
                  onDelete={handleDeleteNote}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
