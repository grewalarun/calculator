
import './App.css'
import Navbar from './app/components/navbar/Navbar';
import RenderRoutes from './routes/RenderRoutes';

function App() {

  return (
<>
<Navbar/>

    <div className="container mx-auto max-w-[1200px] px-4">
 <RenderRoutes/> 
 </div> 

 </>
  )
}

export default App
