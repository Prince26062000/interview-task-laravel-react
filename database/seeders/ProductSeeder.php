<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\Review;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Wireless Bluetooth Headphones',
                'price' => 79.99,
                'short_description' => 'Premium wireless headphones with noise cancellation and 30-hour battery life.',
                'description' => 'Experience crystal-clear audio with our premium wireless Bluetooth headphones. Featuring advanced Active Noise Cancellation (ANC) technology, these headphones immerse you in your music by blocking out ambient noise. With a 30-hour battery life, comfortable over-ear design, and premium memory foam ear cushions, they are perfect for long listening sessions. Compatible with all Bluetooth-enabled devices.',
                'image' => null,
            ],
            [
                'name' => 'Smart Watch Pro',
                'price' => 199.99,
                'short_description' => 'Feature-packed smartwatch with health monitoring and GPS tracking.',
                'description' => 'Stay connected and monitor your health with the Smart Watch Pro. Featuring a stunning 1.8" AMOLED display, built-in GPS, heart rate monitoring, blood oxygen tracking, and sleep analysis. Water-resistant up to 50 meters, it\'s perfect for swimming and outdoor activities. With 7-day battery life and 100+ watch faces, it\'s the ultimate wrist companion.',
                'image' => null,
            ],
            [
                'name' => 'Portable Bluetooth Speaker',
                'price' => 49.99,
                'short_description' => 'Waterproof portable speaker with 360° surround sound.',
                'description' => 'Take your music anywhere with this powerful portable Bluetooth speaker. Delivering rich 360° surround sound with deep bass, this speaker is IPX7 waterproof and dustproof. Perfect for outdoor adventures, pool parties, or beach trips. With 12 hours of playtime, built-in microphone for calls, and the ability to pair two speakers for stereo sound.',
                'image' => null,
            ],
            [
                'name' => 'Mechanical Gaming Keyboard',
                'price' => 129.99,
                'short_description' => 'RGB mechanical keyboard with hot-swappable switches.',
                'description' => 'Dominate your gaming sessions with this premium mechanical keyboard. Featuring hot-swappable switches, per-key RGB backlighting with 16.8 million colors, and N-key rollover for precise input. The aircraft-grade aluminum frame ensures durability, while the detachable USB-C cable and included wrist rest provide convenience and comfort.',
                'image' => null,
            ],
            [
                'name' => 'Ultra-Slim Laptop Stand',
                'price' => 39.99,
                'short_description' => 'Ergonomic aluminum laptop stand with adjustable height.',
                'description' => 'Improve your posture and productivity with this ultra-slim aluminum laptop stand. Featuring 6 adjustable height settings, it elevates your laptop to eye level, reducing neck and back strain. The open-base design allows for excellent ventilation, keeping your laptop cool. Foldable and lightweight, it\'s perfect for both office and travel use. Compatible with laptops from 10" to 17".',
                'image' => null,
            ],
            [
                'name' => 'Wireless Charging Pad',
                'price' => 29.99,
                'short_description' => 'Fast wireless charger compatible with all Qi-enabled devices.',
                'description' => 'Charge your devices effortlessly with this sleek wireless charging pad. Supporting up to 15W fast charging for compatible devices, it works through cases up to 8mm thick. The ultra-thin design with LED indicator and smart temperature control makes it the perfect bedside or desk companion. Compatible with all Qi-enabled smartphones and earbuds.',
                'image' => null,
            ],
            [
                'name' => '4K Action Camera',
                'price' => 249.99,
                'short_description' => 'Rugged 4K action camera with image stabilization.',
                'description' => 'Capture every adventure in stunning 4K resolution at 60fps with this rugged action camera. Featuring advanced electronic image stabilization (EIS), waterproof up to 33ft without a housing, and a 2" touchscreen display. With WiFi connectivity for instant sharing, voice control, and a 170° wide-angle lens, it\'s the ultimate adventure companion. Includes mounting accessories and a 32GB microSD card.',
                'image' => null,
            ],
            [
                'name' => 'Noise Cancelling Earbuds',
                'price' => 149.99,
                'short_description' => 'True wireless earbuds with hybrid ANC and transparency mode.',
                'description' => 'Immerse yourself in pure audio with these true wireless earbuds. Featuring hybrid Active Noise Cancellation and transparency mode, they adapt to your environment seamlessly. With 8 hours of battery life (32 hours with the charging case), IPX5 water resistance, and premium 12mm drivers, they deliver audiophile-quality sound. Touch controls and seamless device switching make them effortless to use.',
                'image' => null,
            ],
        ];

        foreach ($products as $productData) {
            $product = Product::create($productData);

            // Add sample reviews for each product
            $sampleReviews = [
                ['user_name' => 'John D.', 'rating' => 5, 'comment' => 'Absolutely love this product! Exceeded my expectations.'],
                ['user_name' => 'Sarah M.', 'rating' => 4, 'comment' => 'Great quality and fast shipping. Would recommend.'],
                ['user_name' => 'Mike R.', 'rating' => 4, 'comment' => 'Good value for the price. Works as described.'],
                ['user_name' => 'Emily K.', 'rating' => 5, 'comment' => 'Best purchase I\'ve made this year!'],
                ['user_name' => 'Alex T.', 'rating' => 3, 'comment' => 'Decent product. Could be improved in some areas.'],
            ];

            // Add 2-4 random reviews per product
            $reviewCount = rand(2, 4);
            $selectedReviews = array_slice($sampleReviews, 0, $reviewCount);

            foreach ($selectedReviews as $review) {
                $product->reviews()->create($review);
            }
        }
    }
}
