<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create(
            'evenement_images',
            function (Blueprint $table) {

                $table->id();

                $table
                    ->foreignId('evenement_id')
                    ->constrained('evenements')
                    ->cascadeOnDelete();

                $table->string('image');

                $table
                    ->string('caption')
                    ->nullable();

                $table
                    ->unsignedInteger('sort_order')
                    ->default(0);

                $table->timestamps();
            }
        );
    }

    public function down(): void
    {
        Schema::dropIfExists(
            'evenement_images'
        );
    }
};
