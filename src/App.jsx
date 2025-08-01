import { Toaster } from "react-hot-toast";
import Header from "./components/Header";
import YoutubeVideo from "./components/YoutubeVideo";
import { NotesProvider } from "./contexts/NotesContext";
import { PlayerProvider } from "./contexts/PlayerContext";
import Notes from "./notes/Notes";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-400 via-cyan-200 to-cyan-300">
      <PlayerProvider>
        <NotesProvider>
          <Header />
          <YoutubeVideo />
          <Notes />
          <Toaster 
            position="bottom-right" 
            toastOptions={{
              style: {
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                color: 'white',
                borderRadius: '12px',
                fontSize: '14px'
              }
            }}
          />
        </NotesProvider>
      </PlayerProvider>
    </div>
  );
}

export default App;
