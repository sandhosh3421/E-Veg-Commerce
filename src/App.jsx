import VeggiesData from './VeggiesData.jsx'
import Cart from './Cart.jsx'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NotFound from './NotFound.jsx';
import { CartProvider } from './CartContext.jsx';

function App() {

  return(
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<VeggiesData />}/>
          <Route path='/cart' element={<Cart />}/>
          <Route path='*' element={<NotFound/>}/>
        </Routes>
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
