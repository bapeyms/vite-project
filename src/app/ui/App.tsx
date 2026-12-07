import { useState } from "react";

import type IUser from "../../entities/user/model/IUser";
import AppContext from "../../features/context/lib/AppContext";
import Router from "./Router";

export default function App() {
  const [user, setUser] = useState<IUser | undefined>();
  const [isBusy, setBusy] = useState<boolean>(false);

  return <AppContext.Provider value={{user, setUser, isBusy, setBusy}}>
    <Router />
  </AppContext.Provider>;
}