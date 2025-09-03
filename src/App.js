import {BrowserRouter, Routes ,Route} from "react-router-dom"
import Books from "./Component/Books";
import Add from "./Component/Add";
import Update from "./Component/Update";
import "./style.css"

function App() {
  return (
    <div className="App">
     {/* Hello */}
     <BrowserRouter>
     <Routes>
      <Route path="/" element={<Books/>}></Route>
      <Route path="/add" element={<Add/>}></Route>
      <Route path="/update/:id" element={<Update/>}></Route>
     </Routes>
     </BrowserRouter>
    </div>
  );
}

export default App;
