<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('evenements', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('slug')->unique();

            $table->string('category')
                ->default('Événement scolaire');

            $table->text('excerpt')->nullable();

            $table->longText('description');

            $table->date('event_date');

            $table->time('start_time')
                ->nullable();

            $table->time('end_time')
                ->nullable();

            $table->string('location')
                ->nullable();

            $table->string('image')
                ->nullable();

            $table->boolean('is_published')
                ->default(false);

            $table->boolean('is_featured')
                ->default(false);

            $table->timestamp('published_at')
                ->nullable();

            $table->foreignId('user_id')
                ->nullable()
                ->constrained()
                ->nullOnDelete();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists(
            'evenements'
        );
    }
};
