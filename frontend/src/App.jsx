import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shortener from "./components/Shortener";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shortener />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
