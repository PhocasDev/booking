import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./Pages/Home";


import ShowOuter from "./Components/ShowOuter";
import Login from "./Pages/Login";
import About from "./Pages/About";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ShowOuter />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
