import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";

import Home from "../../pages/home/Home";
import About from "../../pages/about/About"
import Contact from "../../pages/contact/Contact";
import Layout from "../../widgets/layout/Layout";
import Section from "../../pages/selection/Section";
import NotFound from "../../pages/notfound/NotFound";
import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Auth from "../../pages/auth/Auth";
import Profile from "../../pages/profile/Profile";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>();

  return <AppContext.Provider value={{user, setUser}}>
  <BrowserRouter>

  <Routes>

    <Route path="/" element={<Layout /> }>
      <Route index element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="auth" element={<Auth />} />
      <Route path="contact" element={<Contact />} />
      <Route path="profile" element={<Profile />} />
      <Route path="section/:slug" element={<Section/>} />

      
      <Route path="*" element={<NotFound />} />
    </Route>

  </Routes>

  </BrowserRouter>
  </AppContext.Provider>;
}