import React, { useContext } from 'react';
import './Popular.css';
import { ShopContext } from '../../Context/ShopContext';
import Item from '../Item/Item';

const Popular = () => {
  const { all_product } = useContext(ShopContext);

  return (
    <div className="popular">
      <h1>Brand on the Spotlight</h1>
      <hr />
      <div className="popular-item">
        {all_product
          .slice(0, 4) // Display only the first 4 products
          .map((item, i) => (
            <Item
              key={i}
              id={item.id}
              name={item.name}
              image={item.image}
              new_price={item.new_price}
              old_price={item.old_price}
            />
          ))}
      </div>
    </div>
  );
};

export default Popular;
