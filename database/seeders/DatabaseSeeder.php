<?php

namespace Database\Seeders;

use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $adminToken1 = Str::random(60);
        $adminToken2 = Str::random(60);
        $userToken = Str::random(60);

        User::query()->updateOrCreate(
            ['email' => 'admin@bookstore.test'],
            [
                'name' => 'BookStore Admin',
                'password' => 'AdminPass123',
                'is_admin' => true,
                'api_token' => hash('sha256', $adminToken1),
            ]
        );

        User::query()->updateOrCreate(
            ['email' => 'admin@gmail.com'],
            [
                'name' => 'Admin User',
                'password' => 'AdminPass456',
                'is_admin' => true,
                'api_token' => hash('sha256', $adminToken2),
            ]
        );

        User::query()->updateOrCreate(
            ['email' => 'reader@gmail.com'],
            [
                'name' => 'Reader User',
                'password' => 'ReaderPass123',
                'is_admin' => false,
                'api_token' => hash('sha256', $userToken),
            ]
        );

        $products = [
            [
                'title' => 'The Midnight Library',
                'author' => 'Matt Haig',
                'category' => 'Fiction',
                'price' => 18.99,
                'inventory' => 14,
                'cover_url' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
                'description' => 'A hopeful novel about regret, possibility, and the many lives we imagine for ourselves. Explore infinite worlds through the mysterious doors of the Midnight Library.',
                'featured' => true,
                'published_year' => 2020,
            ],
            [
                'title' => 'Atomic Habits',
                'author' => 'James Clear',
                'category' => 'Self Development',
                'price' => 21.50,
                'inventory' => 20,
                'cover_url' => 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80',
                'description' => 'A practical playbook for building good habits and breaking the ones that hold us back. Transform your life with tiny changes.',
                'featured' => true,
                'published_year' => 2018,
            ],
            [
                'title' => 'Clean Code',
                'author' => 'Robert C. Martin',
                'category' => 'Technology',
                'price' => 32.00,
                'inventory' => 9,
                'cover_url' => 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=900&q=80',
                'description' => 'A software craftsmanship classic focused on readable, maintainable code. Essential reading for every software professional.',
                'featured' => false,
                'published_year' => 2008,
            ],
            [
                'title' => 'Deep Work',
                'author' => 'Cal Newport',
                'category' => 'Productivity',
                'price' => 19.75,
                'inventory' => 11,
                'cover_url' => 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
                'description' => 'A guide to focused, distraction-free work in a noisy digital world. Master deep concentration for professional success.',
                'featured' => false,
                'published_year' => 2016,
            ],
            [
                'title' => 'Becoming',
                'author' => 'Michelle Obama',
                'category' => 'Biography',
                'price' => 24.25,
                'inventory' => 7,
                'cover_url' => 'https://images.unsplash.com/photo-1511108690759-009324a90311?auto=format&fit=crop&w=900&q=80',
                'description' => 'An intimate memoir about identity, service, and growth from the former First Lady of the United States.',
                'featured' => true,
                'published_year' => 2018,
            ],
            [
                'title' => 'Sapiens',
                'author' => 'Yuval Noah Harari',
                'category' => 'History',
                'price' => 22.40,
                'inventory' => 13,
                'cover_url' => 'https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=900&q=80',
                'description' => 'A sweeping history of humankind from early ancestors to modern societies. Explore the evolution of human civilization.',
                'featured' => false,
                'published_year' => 2011,
            ],
            [
                'title' => 'The Lean Startup',
                'author' => 'Eric Ries',
                'category' => 'Business',
                'price' => 20.00,
                'inventory' => 8,
                'cover_url' => 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
                'description' => 'How modern entrepreneurs build successful businesses with minimal resources and maximum learning.',
                'featured' => false,
                'published_year' => 2011,
            ],
            [
                'title' => 'Think and Grow Rich',
                'author' => 'Napoleon Hill',
                'category' => 'Self Development',
                'price' => 16.99,
                'inventory' => 15,
                'cover_url' => 'https://images.unsplash.com/photo-1507842217343-583f7270bfbb?auto=format&fit=crop&w=900&q=80',
                'description' => 'The classic guide to achieving success through positive thinking and strategic planning.',
                'featured' => false,
                'published_year' => 1937,
            ],
        ];

        foreach ($products as $product) {
            Product::query()->updateOrCreate(
                ['slug' => Str::slug($product['title'])],
                array_merge($product, ['slug' => Str::slug($product['title'])])
            );
        }

        $this->command->info('Database seeding completed successfully!');
        $this->command->info('Test Accounts:');
        $this->command->line("  Admin 1: admin@bookstore.test / AdminPass123");
        $this->command->line("  Admin 2: admin@gmail.com / AdminPass456");
        $this->command->line("  User: reader@gmail.com / ReaderPass123");
    }
}
