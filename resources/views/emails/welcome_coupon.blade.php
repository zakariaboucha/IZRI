<!DOCTYPE html>
<html>
<head>
    <title>Welcome! Here is your 10% Discount</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f9f9f9; color: #333; padding: 20px;">
    <div style="max-w: 600px; margin: 0 auto; background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 4px 10px rgba(0,0,0,0.05);">
        <h2 style="color: #2563eb;">Welcome to Optique!</h2>
        <p>Thank you for subscribing. Your unique coupon:</p>
        
        <div style="background-color: #f3f4f6; border: 2px dashed #9ca3af; padding: 15px; text-align: center; margin: 20px 0; border-radius: 8px;">
            <p style="font-size: 24px; font-weight: bold; margin: 0; letter-spacing: 2px; color: #111827;">{{ $coupon_code }}</p>
        </div>
        
        <p>Use it for <strong>10% OFF</strong> your first order.</p>
        <p>We look forward to helping you see the world clearly.</p>
        
        <p style="margin-top: 30px; border-top: 1px solid #e5e7eb; padding-top: 20px; font-size: 12px; color: #6b7280;">
            &copy; {{ date('Y') }} Optique. All rights reserved.
        </p>
    </div>
</body>
</html>
