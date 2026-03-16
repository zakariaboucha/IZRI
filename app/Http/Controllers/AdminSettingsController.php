<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\TestEmail;

class AdminSettingsController extends Controller
{
    public function publicSettings()
    {
        try {
            $dbSettings = \App\Models\Setting::first();

            return response()->json([
                'site' => [
                    'name' => isset($dbSettings->site_name) ? $dbSettings->site_name : config('app.name', 'IZRIACT'),
                    'email' => isset($dbSettings->email) ? $dbSettings->email : config('mail.from.address', 'contact@izriact.com'),
                    'phone' => isset($dbSettings->phone) ? $dbSettings->phone : '+212 600-000-000',
                    'address' => isset($dbSettings->address) ? $dbSettings->address : '60 Rue KHALID IBN ELOUALID, Nador, Morocco',
                    'description' => isset($dbSettings->description) ? $dbSettings->description : 'Professional e-commerce platform'
                ],
                'social' => [
                    'facebook' => isset($dbSettings->facebook_url) ? $dbSettings->facebook_url : '',
                    'instagram' => isset($dbSettings->instagram_url) ? $dbSettings->instagram_url : '',
                    'twitter' => isset($dbSettings->twitter_url) ? $dbSettings->twitter_url : '',
                    'linkedin' => isset($dbSettings->linkedin_url) ? $dbSettings->linkedin_url : ''
                ]
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch public settings',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function index()
    {
        try {
            if (!auth()->check() || auth()->user()->role !== 'admin') {
                return response()->json(['error' => 'Unauthorized'], 403);
            }

            $dbSettings = \App\Models\Setting::first();

            $settings = [
                'site' => [
                    'name' => isset($dbSettings->site_name) ? $dbSettings->site_name : config('app.name', 'IZRIACT'),
                    'email' => isset($dbSettings->email) ? $dbSettings->email : config('mail.from.address', 'contact@izriact.com'),
                    'phone' => isset($dbSettings->phone) ? $dbSettings->phone : '+212 600-000-000',
                    'address' => isset($dbSettings->address) ? $dbSettings->address : '60 Rue KHALID IBN ELOUALID, Nador, Morocco',
                    'description' => isset($dbSettings->description) ? $dbSettings->description : 'Professional e-commerce platform'
                ],
                'smtp' => [
                    'host' => config('mail.mailers.smtp.host', 'smtp.gmail.com'),
                    'port' => config('mail.mailers.smtp.port', '587'),
                    'username' => config('mail.mailers.smtp.username', 'your-email@gmail.com'),
                    'password' => '', // Never return password
                    'encryption' => config('mail.mailers.smtp.encryption', 'tls')
                ],
                'payment' => [
                    'stripe_key' => config('services.stripe.key', ''),
                    'stripe_secret' => '', // Never return secret key
                    'currency' => 'MAD',
                    'tax_rate' => '20',
                    'shipping_cost' => '30',
                    'free_shipping_threshold' => '500'
                ],
                'social' => [
                    'facebook' => isset($dbSettings->facebook_url) ? $dbSettings->facebook_url : '',
                    'instagram' => isset($dbSettings->instagram_url) ? $dbSettings->instagram_url : '',
                    'twitter' => isset($dbSettings->twitter_url) ? $dbSettings->twitter_url : '',
                    'linkedin' => isset($dbSettings->linkedin_url) ? $dbSettings->linkedin_url : ''
                ],
                'features' => [
                    'maintenance_mode' => false,
                    'allow_registration' => true,
                    'email_verification' => true,
                    'notifications' => true,
                    'low_stock_alert' => true,
                    'auto_backup' => false
                ],
                'backup' => [
                    'frequency' => 'daily',
                    'retention_days' => '30',
                    'last_backup' => null
                ]
            ];

            return response()->json($settings);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to fetch settings',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request)
    {
        try {
            if (!auth()->check() || auth()->user()->role !== 'admin') {
                return response()->json(['error' => 'Unauthorized'], 403);
            }

            $settings = $request->all();

            // Convert boolean strings to actual booleans
            $settings = $this->convertBooleanValues($settings);

            // Validate settings
            $validated = $request->validate([
                'site.name' => 'required|string|max:255',
                'site.email' => 'required|email',
                'site.phone' => 'required|string|max:20',
                'site.address' => 'required|string|max:255',
                'site.description' => 'required|string|max:1000',
                
                'smtp.host' => 'nullable|string',
                'smtp.port' => 'nullable|string',
                'smtp.username' => 'nullable|string',
                'smtp.password' => 'nullable|string',
                'smtp.encryption' => 'nullable|in:tls,ssl,none',
                
                'payment.stripe_key' => 'nullable|string',
                'payment.stripe_secret' => 'nullable|string',
                'payment.currency' => 'required|in:MAD,USD,EUR',
                'payment.tax_rate' => 'required|numeric|min:0|max:100',
                'payment.shipping_cost' => 'required|numeric|min:0',
                'payment.free_shipping_threshold' => 'required|numeric|min:0',
                
                'social.facebook' => 'nullable|url',
                'social.instagram' => 'nullable|url',
                'social.twitter' => 'nullable|url',
                'social.linkedin' => 'nullable|url',
                
                'features.maintenance_mode' => 'boolean',
                'features.allow_registration' => 'boolean',
                'features.email_verification' => 'boolean',
                'features.notifications' => 'boolean',
                'features.low_stock_alert' => 'boolean',
                'features.auto_backup' => 'boolean',
                
                'backup.frequency' => 'required|in:hourly,daily,weekly,monthly',
                'backup.retention_days' => 'required|integer|min:1|max:365'
            ]);

            // Update database settings
            $dbSettings = \App\Models\Setting::first() ?? new \App\Models\Setting();
            $dbSettings->fill([
                'site_name' => $validated['site']['name'],
                'email' => $validated['site']['email'],
                'phone' => $validated['site']['phone'],
                'address' => $validated['site']['address'],
                'description' => $validated['site']['description'],
                'facebook_url' => $validated['social']['facebook'] ?? null,
                'instagram_url' => $validated['social']['instagram'] ?? null,
                'twitter_url' => $validated['social']['twitter'] ?? null,
                'linkedin_url' => $validated['social']['linkedin'] ?? null,
            ]);
            $dbSettings->save();

            // Update .env file (simplified approach)
            $this->updateEnvironmentFile($validated);

            return response()->json([
                'message' => 'Settings updated successfully',
                'settings' => $validated
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'error' => 'Validation failed',
                'message' => $e->getMessage(),
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to update settings',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    private function convertBooleanValues($settings)
    {
        if (isset($settings['features'])) {
            foreach ($settings['features'] as $key => $value) {
                if (is_string($value)) {
                    $settings['features'][$key] = $value === 'true' || $value === '1';
                }
            }
        }
        return $settings;
    }

    public function testEmail(Request $request)
    {
        try {
            if (!auth()->check() || auth()->user()->role !== 'admin') {
                return response()->json(['error' => 'Unauthorized'], 403);
            }

            $recipient = auth()->user()->email;
            
            Mail::to($recipient)->send(new TestEmail());
            
            return response()->json(['message' => 'Test email sent successfully']);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to send test email',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function createBackup(Request $request)
    {
        try {
            if (!auth()->check() || auth()->user()->role !== 'admin') {
                return response()->json(['error' => 'Unauthorized'], 403);
            }

            // Simple backup logic
            $filename = 'backup_' . date('Y-m-d_H-i-s') . '.sql';
            $backupPath = storage_path('app/backups/' . $filename);
            
            // Create backups directory if it doesn't exist
            if (!is_dir(storage_path('app/backups'))) {
                mkdir(storage_path('app/backups'), 0755, true);
            }

            // Create database backup
            $command = sprintf(
                'mysqldump -u%s -p%s %s > %s',
                config('database.username'),
                config('database.password'),
                config('database.database'),
                $backupPath
            );

            exec($command, $output, $returnCode);

            if ($returnCode === 0) {
                return response()->json([
                    'message' => 'Backup created successfully',
                    'filename' => $filename,
                    'created_at' => now()
                ]);
            } else {
                throw new \Exception('Backup creation failed');
            }
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Failed to create backup',
                'message' => $e->getMessage()
            ], 500);
        }
    }

    private function updateEnvironmentFile($settings)
    {
        $envFile = base_path('.env');
        
        if (!file_exists($envFile)) {
            throw new \Exception('.env file not found');
        }
        
        $envContent = file_get_contents($envFile);

        // Update site settings
        if (isset($settings['site']['name'])) {
            $envContent = $this->updateEnvVariable($envContent, 'APP_NAME', $settings['site']['name']);
        }

        // Update mail settings
        if (isset($settings['smtp']['host'])) {
            $envContent = $this->updateEnvVariable($envContent, 'MAIL_HOST', $settings['smtp']['host']);
        }
        if (isset($settings['smtp']['port'])) {
            $envContent = $this->updateEnvVariable($envContent, 'MAIL_PORT', $settings['smtp']['port']);
        }
        if (isset($settings['smtp']['username'])) {
            $envContent = $this->updateEnvVariable($envContent, 'MAIL_USERNAME', $settings['smtp']['username']);
        }
        if (!empty($settings['smtp']['password'])) {
            $envContent = $this->updateEnvVariable($envContent, 'MAIL_PASSWORD', $settings['smtp']['password']);
        }
        if (isset($settings['smtp']['encryption'])) {
            $envContent = $this->updateEnvVariable($envContent, 'MAIL_ENCRYPTION', $settings['smtp']['encryption']);
        }

        // Update Stripe settings
        if (!empty($settings['payment']['stripe_key'])) {
            $envContent = $this->updateEnvVariable($envContent, 'STRIPE_KEY', $settings['payment']['stripe_key']);
        }
        if (!empty($settings['payment']['stripe_secret'])) {
            $envContent = $this->updateEnvVariable($envContent, 'STRIPE_SECRET', $settings['payment']['stripe_secret']);
        }

        file_put_contents($envFile, $envContent);
    }

    private function updateEnvVariable($envContent, $key, $value)
    {
        // Escape quotes in values
        $value = str_replace('"', '\\"', $value);
        
        // Check if variable exists
        if (preg_match("/^{$key}=.*/m", $envContent)) {
            // Update existing variable
            return preg_replace("/^{$key}=.*/m", "{$key}=\"{$value}\"", $envContent);
        } else {
            // Add new variable at the end
            return $envContent . "\n{$key}=\"{$value}\"";
        }
    }
}
