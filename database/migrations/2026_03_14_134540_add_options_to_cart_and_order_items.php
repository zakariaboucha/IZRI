<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            // Add a regular index for cart_id first so the foreign key doesn't get upset when we drop the unique index
            $table->index('cart_id');
            $table->dropUnique(['cart_id', 'product_id']);
            
            $table->string('color')->nullable()->after('product_id');
            $table->string('size')->nullable()->after('color');
            $table->string('lens_type')->nullable()->after('size');
            $table->decimal('lens_extra_price', 8, 2)->default(0.00)->after('lens_type');
            
            $table->unique(['cart_id', 'product_id', 'color', 'size', 'lens_type'], 'cart_items_options_unique');
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->string('color')->nullable()->after('product_id');
            $table->string('size')->nullable()->after('color');
            $table->string('lens_type')->nullable()->after('size');
            $table->decimal('lens_extra_price', 8, 2)->default(0.00)->after('lens_type');
        });
    }

    public function down(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropUnique('cart_items_options_unique');
            $table->unique(['cart_id', 'product_id']);
            $table->dropIndex(['cart_id']);
            $table->dropColumn(['color', 'size', 'lens_type', 'lens_extra_price']);
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn(['color', 'size', 'lens_type', 'lens_extra_price']);
        });
    }
};
