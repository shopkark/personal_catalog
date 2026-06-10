import MyNavigationBar from "./components/MyNavigationBar";
import Home from "./components/Home";
import Boxes from "./components/Boxes";
import Bookshelves from "./components/Bookshelves";

import { Navigate, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <div>
      <MyNavigationBar />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/box" element={<Boxes />}></Route>
        <Route path="/bookshelf" element={<Bookshelves />} ></Route>
      </Routes>
    </div>
  );
}

export default App;
