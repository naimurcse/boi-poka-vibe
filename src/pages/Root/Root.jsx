import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer.jsx";
import NavBar from "../../components/Header/NavBar.jsx";
const Root = () => {
  return (
    <div>
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
