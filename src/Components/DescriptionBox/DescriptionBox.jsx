import React, { useState } from 'react';
import './DescriptionBox.css';

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState('description'); // Track active tab

  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div 
          className={`descriptionbox-nav-box ${activeTab === 'description' ? 'active' : ''}`}
          onClick={() => setActiveTab('description')}
        >
          Description
        </div>
        <div 
          className={`descriptionbox-nav-box ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews (0)
        </div>
      </div>

      <div className="descriptionbox-content">
        {activeTab === 'description' ? (
          <div className="descriptionbox-description">
            <p>Building a strong home starts with choosing the right materials, and that includes the bricks, stone chips, and cement bricks you use. These materials play a crucial role in providing both strength and longevity to your structure. Whether it’s the walls, foundation, or finishing touches, these elements come together to create a safe and durable home. Let’s take a quick look at how each of these materials is made and why they are important.</p>
            <p>The bricks we offer are made by firing high-quality clay in a kiln. This process ensures that they are tough, weather-resistant, and perfect for building strong walls that can stand the test of time. These bricks also provide natural insulation, helping to regulate temperature in your home. They’re known for their durability and their timeless appeal, giving any home a rustic, classic look while also being built to last.</p>
            <p>Stone chips are small fragments of stone that are crushed and used in concrete. They add strength and stability to the mix, making them an essential part of constructing foundations and structural elements. Stone chips are both reliable and cost-effective, providing the extra support needed for heavy-duty construction while being easy to incorporate into any project.</p>
            <p>Cement bricks are made by mixing cement, sand, and water, and allowing them to harden into solid blocks. They are incredibly strong and commonly used for building load-bearing walls. Thanks to their uniform shape and size, they are easy to work with and maintain. Cement bricks are also fire-resistant, adding an extra layer of safety to your home.</p>
            <p>Choosing the right building materials is key to creating a safe, long-lasting home. The red bricks, stone chips, and cement bricks we offer are all designed to provide strength, durability, and aesthetic value. These materials will not only hold your structure together but also give it the quality and appeal it deserves.</p>
          </div>
        ) : (
          <div className="descriptionbox-reviews">
            <p>Thank you for visiting our review page. Currently, this section is under construction as we work on building a dedicated platform where customers can share their experiences and feedback. Our website is newly launched, and at present, we are primarily serving the Bankura town area. As we continue to expand, we are committed to introducing a comprehensive and user-friendly review system that will allow for greater interaction and transparency. Our goal is to ensure that future visitors can make informed decisions based on genuine customer insights. We truly appreciate your patience and support during this early phase and look forward to creating a space where your voice can directly shape and strengthen our services.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;
