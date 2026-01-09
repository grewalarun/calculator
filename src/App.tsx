import {styled } from "styled-components";
import './App.css'
import Navbar from './app/components/navbar/Navbar';
import RenderRoutes from './routes/RenderRoutes';

function App() {

 const Container = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    color: ${({ theme }) => theme.text};
`;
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
