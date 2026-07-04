import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Questions from "./Questions";
import Roadmap from "./Roadmap";

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/questions" element={
                <Questions />
            } />
            <Route path='/roadmap' element={<Roadmap />} /> 
        </Routes>
    </BrowserRouter>

   );
}
export default App;
   