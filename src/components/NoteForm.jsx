
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  FileText,
  AlignLeft,
  Save,
  X,
  Sparkles,
} from "lucide-react";

export default function NoteForm({
  onSubmit,
  editingNote,
  onCancelEdit,
  disabled = false,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    setTitle(editingNote?.title || "");
    setContent(editingNote?.content || "");
  }, [editingNote]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim() || disabled) return;

    onSubmit({
      title: title.trim(),
      content: content.trim(),
    });

    if (!editingNote) {
      setTitle("");
      setContent("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Title */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <FileText size={16} className="text-blue-600" />
          Note Title
        </label>

        <Input
          placeholder="Give your note a meaningful title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          className="h-12 rounded-xl border-slate-200 bg-slate-50 px-4 transition focus:bg-white focus:ring-2 focus:ring-blue-500/20"
          required
          disabled={disabled}
        />

        <p className="text-right text-xs text-slate-400">
          {title.length}/120 characters
        </p>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-700">
          <AlignLeft size={16} className="text-blue-600" />
          Note Content
        </label>

        <Textarea
          placeholder="Start writing your thoughts, ideas, or study notes..."
          rows={6}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="resize-y rounded-xl border-slate-200 bg-slate-50 p-4 leading-7 transition focus:bg-white focus:ring-2 focus:ring-blue-500/20"
          required
          disabled={disabled}
        />

        <p className="text-right text-xs text-slate-400">
          {content.length} characters
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
        <Button
          type="submit"
          disabled={disabled || !title.trim() || !content.trim()}
          className="h-11 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 font-semibold shadow-md shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700"
        >
          {editingNote ? (
            <>
              <Save size={16} className="mr-2" />
              Update Note
            </>
          ) : (
            <>
              <Sparkles size={16} className="mr-2" />
              Save Note
            </>
          )}
        </Button>

        {editingNote && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancelEdit}
            disabled={disabled}
            className="h-11 rounded-xl px-5"
          >
            <X size={16} className="mr-2" />
            Cancel
          </Button>
        )}

        <span className="ml-auto hidden items-center gap-1.5 text-xs text-slate-400 sm:flex">
          <Sparkles size={13} />
          Your ideas, your workspace
        </span>
      </div>
    </form>
  );
}
