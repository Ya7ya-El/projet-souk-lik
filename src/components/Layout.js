import { useEffect } from "react";
import Header from "./Header";
import NavBar from "./NavBar";

function Layout({ nombreArticles, simple = false, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="app">
      <Header nombreArticles={nombreArticles} simple={simple} />
      {!simple && <NavBar />}
      <main>{children}</main>
    </div>
  );
}

export default Layout;
