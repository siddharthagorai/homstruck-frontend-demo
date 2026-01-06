import React, { useContext, useState, useRef, useLayoutEffect } from 'react';
import './CSS/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
import Item from '../Components/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  const [sortOrder, setSortOrder] = useState(""); // Keeps track of the sorting order
  const [visibleCount, setVisibleCount] = useState(12); // Number of products visible at once
  const scrollToRef = useRef(null); // Ref to scroll to the first new item
  const lastVisibleCount = useRef(12); // Track the number of products displayed before loading more

  // Filter products based on the category passed as a prop
  const filteredProducts = all_product.filter(
    (item) => item.category === props.category
  );

  // Sort products based on the selected sort order
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.new_price - b.new_price;
    if (sortOrder === "highToLow") return b.new_price - a.new_price;
    return 0; // Default (no sorting)
  });

  // Get only the visible products based on the current visible count
  const visibleProducts = sortedProducts.slice(0, visibleCount);

  // Load more products when "Explore More" is clicked
  const handleShowMore = () => {
    lastVisibleCount.current = visibleCount; // Update the previous visible count
    setVisibleCount((prev) => prev + 12); // Increase visible count by 12
  };

  // Scroll to the first new item after more products are loaded
  useLayoutEffect(() => {
    if (visibleCount > 12 && scrollToRef.current) {
      scrollToRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [visibleCount]);

  return (
    <div className='shop-category'>
      {/* Banner Image */}
      <img className='shopcategory-banner' src={props.banner} alt="Category Banner" />
      
      {/* Sorting Section */}
      <div className="shopcategory-indexSort">
        <p>
          <span>Showing 1–{Math.min(visibleCount, sortedProducts.length)} </span> 
          out of {filteredProducts.length} goods
        </p>

        {/* Sort Dropdown */}
        <div className="shopcategory-sort">
          <label htmlFor="sort">Sort by:</label>
          <select
            id="sort"
            onChange={(e) => setSortOrder(e.target.value)}
            value={sortOrder}
          >
            <option value="">Relevance</option>
            <option value="lowToHigh">Price: Low to High</option>
            <option value="highToLow">Price: High to Low</option>
          </select>      
        </div>
      </div>

      {/* Product List */}
      <div className="shopcategory-products">
        {visibleProducts.map((item, i) => {
          const isFirstNew = i === lastVisibleCount.current;
          return (
            <div key={item.id} ref={isFirstNew ? scrollToRef : null}>
              <Item
                id={item.id}
                name={item.name}
                image={item.image}
                new_price={item.new_price}
                old_price={item.old_price}
              />
            </div>
          );
        })}
      </div>

      {/* Load More Button */}
      {visibleCount < sortedProducts.length && (
        <div
          className="shopcategory-loadmore"
          onClick={handleShowMore}
          style={{ cursor: 'pointer' }}
        >
          Explore More
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
