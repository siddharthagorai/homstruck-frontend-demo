
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import Footer from './Components/Footer/Footer';
import redbricks_banner from './Components/Assets/banner_redbricks.png'
import stonechips_banner from './Components/Assets/banner_stonechips.png'
import cementbricks_banner from './Components/Assets/banner_cementbricks.png'
import About from './Components/About/About';
import TermsCondition from './Components/TermsCondition/TermsCondition';
import SearchPage from './Components/SearchPage/SearchPage';
import CartItems from './Components/CartItems/CartItems';
import CheckoutForm from './Components/CheckoutForm/CheckoutForm';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/redbricks' element={<ShopCategory banner={redbricks_banner} category="Red Bricks" />} />
          <Route path='/stonechips' element={<ShopCategory banner={stonechips_banner} category="Stone Chips" />} />
          <Route path='/cementbricks' element={<ShopCategory banner={cementbricks_banner} category="Cement Bricks" />} />
          <Route path="/product" element={<Product />}>
            <Route path=':productId' element={<Product />} />
          </Route>
          <Route path='/cart' element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/TermsCondition" element={<TermsCondition />} />
          <Route path="/search/:keyword" element={<SearchPage />} />
          <Route path="/" element={<CartItems />} />
          <Route path="/CheckoutForm" element={<CheckoutForm />} />
        </Routes>

        <Footer />

      </BrowserRouter>
    </div>
  );
}

export default App;
