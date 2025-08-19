import DataWaveLogo from "../../components/DataWaveLogo"
import { navRoutes } from "../../data"
import { Link } from "react-scroll"
import "./Navbar.css"


const Navbar = () => {
  return (
    <nav id="navbar">
      <DataWaveLogo />
      <div className="route-wrapper">
        {
          navRoutes.map((route, index) => (
            <Link to={route.id} className="route" activeClass="active" smooth={true} spy={true} offset={-50} key={index}>{route.name}</Link>
          ))
        }
      </div>
    </nav>
  )
}

export default Navbar