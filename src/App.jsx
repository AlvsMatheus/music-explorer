import { Routes, Route, Navigate } from "react-router-dom"
import Explorer from "./pages/Explorer"
import Detail from "./pages/Details"
import { MusicProvider } from "./context/MusicContext"

function App() {
  return (
    <MusicProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/explorer" replace />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/details/:id" element={<Detail/>}></Route>
      </Routes>
    </MusicProvider>
  )
}

export default App
