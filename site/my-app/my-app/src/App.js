import './App.css';
import Header from './Component/Header';
import Footer from './Component/Footer';
import Home from './Component/Home';
import Features from './Component/Features';
import About from './Component/About';
import Pricing from './Component/Pricing';
import Contact from './Component/Contact';




function App() {

  // const handleNavClick = (targetId, x) => {
  //   const element = document.getElementById(targetId);
  //   const changeColor = document.getElementById(x);
  //   if (element) {
  //     element.scrollIntoView({ behavior: "smooth" })
  //     changeColor.parentElement.classList.add("change");
  //     if(changeColor.parentElement.change){
  //       changeColor.parentElement.classList.remove("change");
  //     }
  //   }

  // }

  window.scroll({behavior: "smooth"})

  return (
    <div className="App">
      <Header/>

      <Home/>

      <Features/>

      <About/>

      <Pricing/>

      <Contact/>

      <Footer/>
    </div>
  );
}


{/* <div className="nav-brand">
  <a href="#home" onClick= {handleNavClick("home")} className="nav-brand">
    DORSIN
  </a>
</div>
<ul className="nav-menu">
  <li>
    <a href="#home" onClick={handleNavClick("home", "h")} id='h'>
      Home
    </a>
  </li>
  <li>
    <a href="#features" onClick={handleNavClick("features", "f")} id='f'>
      Features
    </a>
  </li>
  <li>
    <a href="#about" onClick={handleNavClick("about", "a")} id='a'>
      About
    </a>
  </li>
  <li>
    <a href="#pricing" onClick={handleNavClick("pricing", "p")} id='p'>
      Pricing
    </a>
  </li>
  <li>
    <a href="#contact" onClick={handleNavClick("contact", "c")} id='c'>
      Contact
    </a>
  </li>
</ul> */}
{/* <a href="#home" onClick={handleNavClick("home")} className="nav-brand">
  DORSIN
</a> */}

export default App;
