import './App.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from './Component/Header';
import Banner from './Component/Banner';
import About from './Component/About';
import Services from './Component/Services';
import Solution from './Component/Solution';
import Process from './Component/Process';
import Prosub from './Component/Pro-sub';
import Team from './Component/Team';
import Clients from './Component/Clients';
import Blog from './Component/Blog';
import Contact from './Component/Contact';

// https://themes.codezion.com/tm/react/dronyug/
function App() {
  return (
    <div className="App">
      <Header/>

      <Banner/>

      <About/>

      <Services/>

      <Solution/>

      <Process/>
      
      <Prosub/>

      <Team/>
      
      <Clients/>

      <Blog/>

      <Contact/>
      
    </div>
  );
}

export default App;
