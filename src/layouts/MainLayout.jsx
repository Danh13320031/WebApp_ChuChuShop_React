import { Outlet } from "react-router-dom";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import Nav from "../components/nav/Nav";

MainLayout.propTypes = {};

function MainLayout(props) {
  return (
    <>
      <Header />
      <Nav />
      <main className="main" id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;
