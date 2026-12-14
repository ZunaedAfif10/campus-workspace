
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  FileText,
  Pencil,
  Trash2,
  Clock,
  MoreVertical,
} from "lucide-react";

export default function NoteItem({ note, onEdit, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    setDeleting(true);
    try {
      await onDelete(note.id);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <Card className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50">

      {/* Top Accent */}
      <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 opacity-70 transition-opacity group-hover:opacity-100" />

      <CardHeader className="pb-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <FileText size={18} />
          </div>

          <span className="rounded-lg bg-slate-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Personal Note
          </span>
        </div>

        <CardTitle className="line-clamp-2 break-words text-lg font-bold leading-snug text-slate-900">
          {note.title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="line-clamp-5 whitespace-pre-wrap break-words text-sm leading-7 text-slate-600">
          {note.content}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-5 py-4">
        <span className="text-xs text-slate-400">
          {note.content?.length || 0} characters
        </span>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => onEdit(note)}
            disabled={deleting}
            className="h-9 rounded-lg border-slate-200 bg-white px-3 text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
          >
            <Pencil size={14} className="mr-1.5" />
            Edit
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={handleDelete}
            disabled={deleting}
            className="h-9 rounded-lg px-3"
          >
            <Trash2 size={14} className="mr-1.5" />
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
