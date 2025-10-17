import { Routes, Route } from "react-router-dom";
import Navbar from "./shared/Navbar";
import Home from "./pages/Home";
import Runs from "./pages/Runs";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import styles from "./App.module.css";


export default function App() {
  return (
    <div className={styles.body}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/runs" element={<Runs />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}