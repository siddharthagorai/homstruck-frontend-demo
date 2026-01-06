import React, { useContext, useState } from 'react'; 
import './ProductDisplay.css';
import star_dull_icon from "../Assets/star_dull_icon.png";
import { ShopContext } from '../../Context/ShopContext';
import RelatedProducts from '../RelatedProducts/RelatedProducts';
import DescriptionBox from "../DescriptionBox/DescriptionBox"; // Import the DescriptionBox

const ProductDisplay = (props) => {
  const { product } = props;
  const { addToCart } = useContext(ShopContext);

  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false); // <-- New state for button color

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setAddedToCart(true); // Change button to green

    // Optional: reset back to red after 2 seconds
    setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  };

  // Handle scroll-safe quantity change
  const handleQuantityChange = (e) => {
    const scrollY = window.scrollY;
    setQuantity(Number(e.target.value));
    setTimeout(() => window.scrollTo(0, scrollY), 0);
  };

  return (
    <>
      <div className='productdisplay'>
        <div className="productdisplay-left">
          <div className="productdisplay-img-list">
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
          </div>
          <div className="productdisplay-img">
            <img className='productdisplay-main-img' src={product.image} alt="" />
          </div>
        </div>

        <div className="productdisplay-right">
          <h1>{product.name}</h1>
          <div className="productdisplay-right-stars">
            <img src={star_dull_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <img src={star_dull_icon} alt="" />
            <p>(0)</p>
          </div>
          <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-old">₹{product.old_price}</div>
            <div className="productdisplay-right-price-new">₹{product.new_price}</div>
          </div>
          <div className="productdisplay-right-description">
            <p>Non-returnable</p>
            <p>Non-refundable</p>
            <p>Non-replacable</p>
          </div>

          {/* Quantity Dropdown with scroll fix */}
          <div className="productdisplay-right-size">
            <h1>Quantity</h1>
            <select
              value={quantity}
              onChange={handleQuantityChange}
              style={{ padding: '8px', fontSize: '16px', marginBottom: '16px' }}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((qty) => (
                <option key={qty} value={qty}>
                  {qty}
                </option>
              ))}
            </select>
          </div>

          <button 
            onClick={handleAddToCart} 
            className={addedToCart ? "added" : ""}
          >
            {addedToCart ? "ADDED!" : "ADD TO CART"}
          </button>

          <p className='productdisplay-right-category'><span>Category: </span>{product.category}</p>
          <p className='productdisplay-right-category'><span>Tags: </span>#StructureYourHome</p>
        </div>
      </div>

      {/* Middle Section - Description and Reviews */}
      <DescriptionBox />

      {/* Bottom Section - Related Products */}
      <RelatedProducts category={product.category} currentProductId={product.id} />
    </>
  );
};

export default ProductDisplay;
