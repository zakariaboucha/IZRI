<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product;
use App\Models\Category;

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = Category::pluck('id')->toArray();
        
        if (empty($categories)) {
            $this->command->error('No categories found. Please seed categories first.');
            return;
        }

        $productNames = [
            'AeroTech Titanium', 'Classic Acetate', 'Blue Guard Elite', 'VisionPro Minimal',
            'Carbon Edge Pro', 'Lumina Gold', 'Zenith Aviator', 'Vintage Round',
            'Aura Transparent', 'Crystal Clear', 'Shadow Black', 'Sunset Orange',
            'Ocean Blue', 'Forest Green', 'Ruby Red', 'Pearl White',
            'Midnight Blue', 'Champagne Gold', 'Rose Gold', 'Silver Chrome',
            'Matte Black', 'Glossy White', 'Tortoise Shell', 'Havana Brown',
            'Crystal Pink', 'Electric Blue', 'Fire Red', 'Ice Silver',
            'Royal Purple', 'Emerald Green', 'Copper Bronze', 'Platinum Elite'
        ];

        $descriptions = [
            'Premium quality eyewear with advanced optical technology',
            'Stylish frames designed for comfort and durability',
            'Modern design with superior lens protection',
            'Elegant styling meets functionality',
            'Professional grade optical equipment',
            'Fashion-forward design with classic appeal',
            'High-quality materials for long-lasting wear',
            'Innovative design for the modern user',
            'Luxury eyewear for discerning customers',
            'Comfortable fit with stylish appearance'
        ];

        $products = [];
        
        for ($i = 0; $i < 30; $i++) {
            $products[] = [
                'name' => $productNames[$i],
                'price' => rand(89.99, 499.99),
                'description' => $descriptions[array_rand($descriptions)],
                'category_id' => $categories[array_rand($categories)],
                'stock' => rand(10, 100),
                'low_stock_limit' => rand(5, 15),
                'featured' => rand(0, 4) === 0, // 25% chance to be featured
                'sales_count' => rand(0, 50), // Random sales for testing bestsellers
                'created_at' => now(),
                'updated_at' => now(),
            ];
        }

        // Insert products in batches for better performance
        collect($products)->chunk(10)->each(function ($chunk) {
            Product::insert($chunk->toArray());
        });

        $this->command->info('30 products seeded successfully!');
    }
}
