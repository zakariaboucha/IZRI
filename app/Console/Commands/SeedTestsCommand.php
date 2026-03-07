<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Database\Seeders\TestSeeder;

class SeedTestsCommand extends Command
{
    protected $signature = 'seed:tests';
    protected $description = 'Seed 30 test records into the database';

    public function handle()
    {
        $this->info('Seeding 30 test records...');
        
        $seeder = new TestSeeder();
        $seeder->run();
        
        $this->info('30 test records seeded successfully!');
    }
}
