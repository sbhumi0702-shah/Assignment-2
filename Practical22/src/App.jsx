import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
const Home = lazy(() => import("./pages/Home"));
const Students = lazy(() => import("./pages/Students"));
const About = lazy(() => import("./pages/About"));
function App() {
  return (
    <Suspense fallback={<h2>Loading Page...</h2>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/students" element={<Students />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Suspense>
  );
} export default App;
