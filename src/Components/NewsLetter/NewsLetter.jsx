import React, { useState } from 'react';
import './NewsLetter.css';

const NewsLetter = () => {
  const [email, setEmail] = useState('');

  // Function to handle the subscription action
  const handleSubscribe = () => {
    // Check if email is valid (basic validation)
    if (email) {
      const subject = encodeURIComponent('Subscription Request');
      const body = encodeURIComponent("I'd like to subscribe for Homstruck's exclusive newsletters.");
      const mailtoLink = `mailto:support@homstruck.com?subject=${subject}&body=${body}`;

      // Open the user's default email client with the prepared message
      window.location.href = mailtoLink;
    } else {
      alert('Please enter a valid email!');
    }
  };

  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers On Your Email</h1>
      <p>Subscribe to our newsletter & stay updated.</p>
      <div>
        <input 
          type="email"
          placeholder="example@domain.com" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleSubscribe}>SUBSCRIBE</button>
      </div>
    </div>
  );
};

export default NewsLetter;
