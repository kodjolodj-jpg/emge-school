<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('visites', function (Blueprint $table) {
            $table->id();

            // Responsable / visiteur
            $table->string('name');
            $table->string('email')->nullable();
            $table->string('phone');

            // Enfant concerné
            $table->string('student_name')->nullable();
            $table->string('cycle');

            // Rendez-vous souhaité
            $table->date('preferred_date')->nullable();
            $table->time('preferred_time')->nullable();

            // Informations complémentaires
            $table->text('message')->nullable();

            // Traitement administratif
            $table->string('status')->default('pending');
            $table->text('admin_note')->nullable();

            // Créneau réellement confirmé par l'école
            $table->date('confirmed_date')->nullable();
            $table->time('confirmed_time')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('visites');
    }
};
