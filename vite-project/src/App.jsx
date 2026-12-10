
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Posts from "./Pages/Posts";
import Users from "./Pages/Users";
import Albums from "./Pages/Albums";
import Photos from "./Pages/Photos";
import Comments from "./Pages/Comments";
import Todos from "./Pages/Todos";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/posts" element={<Posts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/albums" element={<Albums />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/comments" element={<Comments />} />
        <Route path="/todos" element={<Todos />} />
      </Routes>
    </>
  );
}

export default App;
