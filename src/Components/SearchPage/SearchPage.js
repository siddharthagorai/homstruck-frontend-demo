import React, { useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';
import './SearchPage.css';

const SearchPage = () => {
  const { keyword } = useParams();
  const { all_product } = useContext(ShopContext);
  const navigate = useNavigate();

  // Filter products based on the keyword
  const filteredProducts = all_product.filter(product =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleItemClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="search-page">
      <h2>Showing results for: "{keyword}"</h2>
      <p>{filteredProducts.length} item(s) found</p>

      {filteredProducts.length === 0 ? (
        <p>No products matched your search.</p>
      ) : (
        <div className="search-item-container">
          {filteredProducts.map(product => (
            <div
              key={product.id}
              className="search-item"
              onClick={() => handleItemClick(product.id)}
            >
              <img
                src={product.image}
                alt={product.name}
                className="search-item-image"
              />
              <h3>{product.name}</h3>
              <p>
                <b>₹{product.new_price}</b>{' '}
                <del className="old-price">₹{product.old_price}</del>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchPage;
