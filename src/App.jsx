import React from 'react';
import { AuthContectProvider } from './Context/authContext';
import Routing from './Components/Routes';
import { BrowserRouter } from 'react-router';
import { OrderContextProvider } from './Context/orderContext';

function App() {

  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

function AppContent() {
  return (
    <AuthContectProvider>
      <OrderContextProvider>
        <Routing />
      </OrderContextProvider>
    </AuthContectProvider>
  )
}

export default App