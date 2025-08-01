import { useNotes } from "../contexts/NotesContext";
import NoteItem from "./NoteItem";

function NotesList() {
  const { notes, create } = useNotes();

  return (
    <div className="space-y-4">
      {create && <NoteItem />}
      {notes.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No notes yet</h3>
          <p className="text-gray-500">Start taking notes while watching the video!</p>
        </div>
      ) : (
        <div>
          {notes.map((note) => (
            <NoteItem key={note.id} note={note} />
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesList;
