<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #e1e1e1; border-radius: 10px; }
        .header { background: #2563eb; color: white; padding: 15px; border-radius: 8px 8px 0 0; text-align: center; }
        .content { padding: 20px; }
        .field { margin-bottom: 15px; border-bottom: 1px solid #f3f4f6; padding-bottom: 10px; }
        .label { font-weight: bold; color: #4b5563; display: block; margin-bottom: 5px; }
        .value { color: #111827; }
        .footer { text-align: center; font-size: 12px; color: #9ca3af; margin-top: 20px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>New Contact Message</h2>
        </div>
        <div class="content">
            <div class="field">
                <span class="label">Full Name:</span>
                <span class="value">{{ $data['fullName'] }}</span>
            </div>
            <div class="field">
                <span class="label">Email:</span>
                <span class="value">{{ $data['email'] }}</span>
            </div>
            <div class="field">
                <span class="label">Phone:</span>
                <span class="value">{{ $data['phone'] ?? 'N/A' }}</span>
            </div>
            <div class="field">
                <span class="label">Subject:</span>
                <span class="value">{{ $data['subject'] }}</span>
            </div>
            <div class="field">
                <span class="label">Message:</span>
                <div class="value" style="white-space: pre-wrap;">{{ $data['message'] }}</div>
            </div>
        </div>
        <div class="footer">
            <p>Sent from your website contact form.</p>
        </div>
    </div>
</body>
</html>
