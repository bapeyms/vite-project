import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../../pages/home/Home";
import About from "../../pages/about/About"
import Contact from "../../pages/contact/Contact";
import Layout from "../../widgets/layout/Layout";
import Section from "../../pages/selection/Selection";
import NotFound from "../../pages/notfound/NotFound";

export default function App() {

  return <>
  <BrowserRouter>

  <Routes>

    <Route path="/" element={<Layout /> }>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path="section/:slug" element={<Section/>} />
      
      <Route path="*" element={<NotFound />} />
    </Route>

  </Routes>

  </BrowserRouter>
  </>;
}