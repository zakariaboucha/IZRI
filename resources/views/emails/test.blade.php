<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Test Email</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f4f4f4;
        }
        .container {
            background-color: #ffffff;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #3b82f6;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            color: #3b82f6;
        }
        .content {
            text-align: center;
            padding: 20px 0;
        }
        .success-icon {
            font-size: 48px;
            color: #10b981;
            margin-bottom: 20px;
        }
        .title {
            font-size: 20px;
            font-weight: bold;
            margin-bottom: 15px;
            color: #1f2937;
        }
        .message {
            font-size: 16px;
            color: #6b7280;
            margin-bottom: 20px;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            font-size: 14px;
            color: #9ca3af;
        }
        .timestamp {
            background-color: #f3f4f6;
            padding: 10px;
            border-radius: 5px;
            margin: 20px 0;
            font-family: monospace;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">IZRIACT</div>
        </div>
        
        <div class="content">
            <div class="success-icon">✅</div>
            <h1 class="title">بريد اختباري ناجح!</h1>
            <p class="message">
                هذا بريد إلكتروني اختباري للتأكد من أن إعدادات البريد تعمل بشكل صحيح.
            </p>
            <div class="timestamp">
                تم الإرسال في: {{ now()->format('Y-m-d H:i:s') }}
            </div>
            <p class="message">
                إذا كنت تقرأ هذه الرسالة، فهذا يعني أن إعدادات SMTP الخاصة بك تم تكوينها بنجاح.
            </p>
        </div>
        
        <div class="footer">
            <p>© {{ date('Y') }} IZRIACT. جميع الحقوق محفوظة.</p>
            <p>هذه رسالة آلية، يرجى عدم الرد عليها.</p>
        </div>
    </div>
</body>
</html>
