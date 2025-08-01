import NotesHeading from "./NotesHeading";
import NotesList from "./NotesList";

function Notes() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <div className="bg-white/60 backdrop-blur-lg rounded-3xl border border-white/20 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500/10 to-blue-500/10 p-6 border-b border-gray-200/50">
          <NotesHeading />
        </div>
        <div className="p-6">
          <NotesList />
        </div>
      </div>
    </section>
  );
}

export default Notes;
