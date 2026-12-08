<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Créneaux de visite ouverts par l'école, réservés directement par les familles.
        Schema::create('visit_slots', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->time('start_time');
            $table->time('end_time');
            $table->unsignedTinyInteger('capacity')->default(1);
            $table->boolean('is_open')->default(true);
            $table->timestamps();

            $table->unique(['date', 'start_time']);
        });

        Schema::table('visites', function (Blueprint $table) {
            $table->foreignId('visit_slot_id')->nullable()->after('id')->constrained('visit_slots')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('visites', function (Blueprint $table) {
            $table->dropConstrainedForeignId('visit_slot_id');
        });

        Schema::dropIfExists('visit_slots');
    }
};
