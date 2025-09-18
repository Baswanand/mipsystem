
import './App.css';
import HomePage from './components/HomePage';
import SignInOutContainer from './components/containers';
import {BrowserRouter,Route, Routes } from 'react-router-dom';

import Settings from './components/settings/Settings'
import ButtonAppBar from './components/navbar/navbar';
import AnchorTemporaryDrawer from './components/sidebar/sidebar';
import Dashboard from './components/dashboard/Dashboard';
import Planning from './components/planning/Planning';

function App() {
  return (
    <div className='App'>
      <ButtonAppBar></ButtonAppBar>
     <BrowserRouter>
        <Routes>
        <Route  path='/' element={<SignInOutContainer/>}></Route>
        <Route  path='/SignInOutContainer' element={<SignInOutContainer/>}></Route>

        
        <Route path='Dashboard' element={<Dashboard/>}></Route>
        <Route path='Settings' element={<Settings/>}></Route>
        <Route path='Planning' element={<Planning/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
    
  );
}

export default App;
