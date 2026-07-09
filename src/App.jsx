import { useState } from "react";
import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Biosketch from "./pages/Biosketch";
import Research from "./pages/Research";
import Publications from "./pages/Publications";
import Members from "./pages/Members";
import Courses from "./pages/Courses";
import Collaborators from "./pages/Collaborators";
import Facilities from "./pages/Facilities";
import Gallery from "./pages/Gallery";
import Footer from "./components/Footer";

function App() {
  const [page, setPage] = useState("home");

  const goto = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Header />
      <Navbar active={page} onNavigate={goto} />

      {page === "home" && <Home onNavigate={goto} />}
      {page === "biosketch" && <Biosketch />}
      {page === "research" && <Research />}
      {page === "publications" && <Publications />}
      {page === "members" && <Members />}
      {page === "courses" && <Courses />}
      {page === "collaborators" && <Collaborators />}
      {page === "facilities" && <Facilities />}
      {page === "gallery" && <Gallery />}

       <Footer onNavigate={goto} />
    </>
  );
}



export default App;