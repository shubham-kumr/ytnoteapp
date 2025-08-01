import AddNewNoteBtn from "./AddNewNoteBtn";

function NotesHeading() {
  return (
    <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-2">
          📝 My Notes
        </h2>
        <p className="text-gray-600 text-sm md:text-base">
          All your timestamped notes in one place. Click any note to jump to that moment in the video.
        </p>
      </div>
      <AddNewNoteBtn />
    </header>
  );
}

export default NotesHeading;
