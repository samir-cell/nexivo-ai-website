import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ScrollManager } from "./components/layout/ScrollManager";
import { Seo } from "./components/Seo";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { HowWeWorkPage } from "./pages/HowWeWorkPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SectorsPage } from "./pages/SectorsPage";
import { ServicesPage } from "./pages/ServicesPage";

/** Every route in the website. Page copy lives in src/content/*. */
export function App() {
  return (
    <Layout>
      <Seo />
      <ScrollManager />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/" element={<ServicesPage />} />
        <Route path="/sectors/" element={<SectorsPage />} />
        <Route path="/how-we-work/" element={<HowWeWorkPage />} />
        <Route path="/about/" element={<AboutPage />} />
        <Route path="/contact/" element={<ContactPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
