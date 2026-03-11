<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('offers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->decimal('discount_amount', 8, 2)->nullable();
            $table->decimal('discount_percent', 5, 2)->nullable();
            $table->dateTime('start_at');
            $table->dateTime('end_at');
            $table->boolean('active')->default(true);
            $table->timestamps();

            // Performance indexes
            $table->index('product_id');
            $table->index('active');
            $table->index(['active', 'start_at', 'end_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('offers');
    }
};
