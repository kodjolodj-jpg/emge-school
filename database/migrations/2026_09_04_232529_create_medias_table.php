<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('medias', function (Blueprint $table) {
            $table->id();

            $table->string('title')->nullable();

            $table->string('category')
                ->default('Vie scolaire');

            $table->string('image');

            $table->text('caption')->nullable();

            $table->unsignedInteger('sort_order')
                ->default(0);

            $table->boolean('is_published')
                ->default(true);

            $table->foreignId('user_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('medias');
    }
};
