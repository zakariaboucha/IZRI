import React, { useState } from 'react';
import couponService from '../../services/couponService';

const CouponInput = ({ total, onCouponApplied, onCouponRemoved, isDarkMode }) => {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [validatedCoupon, setValidatedCoupon] = useState(null); // after validate
  const [appliedCoupon, setAppliedCoupon] = useState(null);    // after apply

  const handleValidateCoupon = async () => {
    console.log("validate clicked");

    if (!code.trim()) {
      setError('Please enter a coupon code');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await couponService.validateCoupon(code, total);
      console.log('Validation response:', response.data);
      if (response.data.valid) {
        setSuccess('Coupon is valid! Click "Apply" to use it.');
        setValidatedCoupon(response.data.coupon);
        console.log('Validated coupon set to:', response.data.coupon);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid coupon code');
      setAppliedCoupon(null);
      console.log('Validation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyCoupon = async () => {
    console.log("Apply button clicked");
    if (!validatedCoupon) {
      setError('Please validate the coupon first');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await couponService.applyCoupon(code, total);
      console.log('Backend response:', response.data);
      if (response.data.success) {
        setSuccess('Coupon applied successfully!');

        // Set local appliedCoupon state for UI display
        setAppliedCoupon(response.data.coupon);

        // Send structured data to parent
        const couponData = {
          coupon: response.data.coupon,
          discount: response.data.discount,
          newTotal: response.data.new_total
        };
        console.log('Sending coupon data to parent:', couponData);
        onCouponApplied(couponData);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply coupon');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setCode('');
    setValidatedCoupon(null);
    setAppliedCoupon(null);
    setError('');
    setSuccess('');
    onCouponRemoved();
  };

  return (
    <div className="coupon-input-section">
      <h4 className="text-lg font-semibold mb-3">Have a coupon code?</h4>

      {!appliedCoupon ? (
        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className={`flex-1 px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode
                  ? 'bg-gray-700 border-gray-600 text-white'
                  : 'border-gray-300 bg-white text-gray-900'
                }`}
              disabled={loading}
            />
            <button
              onClick={handleValidateCoupon}
              disabled={loading || !code.trim()}
              className={`px-4 py-2 rounded-md hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed ${isDarkMode
                  ? 'bg-gray-600 text-white'
                  : 'bg-gray-600 text-white'
                }`}
            >
              {loading ? 'Validating...' : 'Validate'}
            </button>
          </div>

          {console.log("success : " + success + " appliedCoupon : " + appliedCoupon)}
          {success && validatedCoupon && !appliedCoupon && (
            <button
              onClick={handleApplyCoupon}
              disabled={loading}
              className={`w-full px-4 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-md hover:shadow-lg ${isDarkMode
                  ? 'bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800'
                  : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700'
                }`}
              style={{ display: 'block', visibility: 'visible' }}
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Applying...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  Apply Coupon
                </span>
              )}
            </button>
          )}

          {/* Temporary test button - always show after validation */}
          {success && (
            <div className="mt-2">
              <small className="text-green-600">✓ Coupon validated! Apply button should be visible above.</small>
            </div>
          )}
        </div>
      ) : (
        <div className={`applied-coupon rounded-md p-3 border ${isDarkMode
            ? 'bg-green-900 border-green-700'
            : 'bg-green-50 border-green-200'
          }`}>
          <div className="flex justify-between items-center">
            <div>
              <span className={`font-semibold ${isDarkMode
                  ? 'text-green-100'
                  : 'text-green-800'
                }`}>{appliedCoupon.coupon?.code || appliedCoupon.code}</span>
              <span className={`text-sm ml-2 ${isDarkMode
                  ? 'text-green-200'
                  : 'text-green-600'
                }`}>
                {appliedCoupon.coupon?.type === 'fixed'
                  ? `$${appliedCoupon.coupon?.value || appliedCoupon.value} off`
                  : `${appliedCoupon.coupon?.value || appliedCoupon.value}% off`}
              </span>
            </div>
            <button
              onClick={handleRemoveCoupon}
              className={`text-red-600 hover:text-red-800 font-semibold ${isDarkMode
                  ? 'hover:text-red-400'
                  : 'hover:text-red-800'
                }`}
            >
              Remove
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className={`error-message text-sm mt-2 ${isDarkMode
            ? 'text-red-400'
            : 'text-red-600'
          }`}>
          {error}
        </div>
      )}

      {success && (
        <div className={`success-message text-sm mt-2 ${isDarkMode
            ? 'text-green-400'
            : 'text-green-600'
          }`}>
          {success}
        </div>
      )}
    </div>
  );
};

export default CouponInput;
