import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

const Coupon = ({ applyDiscount }) => {
  const { language } = useContext(ThemeContext);
  const [couponCode, setCouponCode] = useState('');
  const [message, setMessage] = useState('');

  const handleApply = () => {
    const validCoupons = {
      SAVE10: 0.1,
      SAVE20: 0.2,
    };

    if (validCoupons[couponCode.toUpperCase()]) {
      applyDiscount(validCoupons[couponCode.toUpperCase()]);
      setMessage(language === 'ar' ? 'تم تطبيق الخصم!' : 'Discount applied!');
    } else {
      setMessage(language === 'ar' ? 'كود غير صالح' : 'Invalid code');
    }
  };

  return (
    <div className="coupon">
      <input
        type="text"
        placeholder={language === 'ar' ? 'أدخل كود الكوبون' : 'Enter coupon code'}
        value={couponCode}
        onChange={(e) => setCouponCode(e.target.value)}
        className="coupon-input"
      />
      <button onClick={handleApply} className="coupon-button">
        {language === 'ar' ? 'تطبيق' : 'Apply'}
      </button>
      {message && <p className="coupon-message">{message}</p>}
    </div>
  );
};

export default Coupon;
