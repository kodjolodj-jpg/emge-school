<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Étapes de la visite virtuelle : un espace de l'école par étape.
        Schema::create('tour_stops', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('summary', 300)->nullable();
            $table->text('description')->nullable();
            $table->string('cycle')->nullable();
            $table->string('panorama')->nullable();
            $table->unsignedInteger('position')->default(0);
            $table->boolean('is_published')->default(false);
            $table->timestamps();
        });

        Schema::create('tour_stop_photos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tour_stop_id')->constrained()->cascadeOnDelete();
            $table->string('path');
            $table->string('caption', 200)->nullable();
            $table->unsignedInteger('position')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tour_stop_photos');
        Schema::dropIfExists('tour_stops');
    }
};
