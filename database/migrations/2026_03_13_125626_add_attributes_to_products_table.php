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
        Schema::table('products', function (Blueprint $table) {
            $table->integer('frame_width')->nullable();
            $table->integer('bridge_width')->nullable();
            $table->integer('temple_length')->nullable();
            $table->foreignId('lens_material_id')->nullable()->constrained('lens_materials')->onDelete('set null');
            $table->foreignId('frame_material_id')->nullable()->constrained('frame_materials')->onDelete('set null');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropForeign(['lens_material_id']);
            $table->dropForeign(['frame_material_id']);
            $table->dropColumn([
                'frame_width',
                'bridge_width',
                'temple_length',
                'lens_material_id',
                'frame_material_id',
            ]);
        });
    }
};
