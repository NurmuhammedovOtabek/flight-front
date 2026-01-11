import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layout';
import Users from './pages/Users';
import Flights from './pages/Flights';

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route path='/' element={<Users/>}/>
          <Route path='/reys' element={<Flights/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;