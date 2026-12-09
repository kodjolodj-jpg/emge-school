<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Vidéos de la galerie (evenement_id vide) ou d'un événement.
        Schema::create('videos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('evenement_id')->nullable()->constrained('evenements')->cascadeOnDelete();
            $table->string('title')->nullable();
            $table->string('caption', 500)->nullable();
            $table->string('category')->nullable();
            // file : envoyée sur le serveur ; youtube, vimeo, facebook : lien
            $table->string('source', 20);
            $table->string('path')->nullable();
            $table->string('url', 500)->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('is_published')->default(true);
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('videos');
    }
};
