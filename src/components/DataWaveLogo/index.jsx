import Logo from "../../assets/Logo"
import Logo2 from "../../assets/scymass.png"

import "./DataWaveLogo.css";


const DataWaveLogo = () => {
  return (
    <div className="logo">
      <Logo/>
      <div>
        <img src={Logo2} alt="Scymass Logo" className="scymass-logo" />
      </div>
      <h1>Scymass</h1>
    </div>
  )
}

export default DataWaveLogo