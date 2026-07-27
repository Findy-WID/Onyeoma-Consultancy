import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import FAQs from "./pages/FAQs.jsx";
import About from "./pages/About.jsx";
import ServicesPage from "./pages/Services.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="faqs" element={<FAQs />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<ServicesPage />} />
      </Route>
    </Routes>
  );
}
