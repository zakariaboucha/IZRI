import React from 'react';
import CouponManager from '../../components/admin/CouponManager';

const AdminCoupons = () => {
  return (
    <div className="admin-coupons-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <CouponManager />
      </div>
    </div>
  );
};

export default AdminCoupons;
