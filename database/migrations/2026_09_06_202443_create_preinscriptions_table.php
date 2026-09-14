<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('preinscriptions', function (Blueprint $table) {
            $table->id();

            /*
            |--------------------------------------------------------------------------
            | Élève
            |--------------------------------------------------------------------------
            */

            $table->string('student_first_name');
            $table->string('student_last_name');

            $table->date('birth_date')->nullable();

            $table->string('cycle');
            $table->string('class_level');


            /*
            |--------------------------------------------------------------------------
            | Parent / Responsable
            |--------------------------------------------------------------------------
            */

            $table->string('parent_name');

            $table->string('email')->nullable();

            $table->string('phone');


            /*
            |--------------------------------------------------------------------------
            | Informations complémentaires
            |--------------------------------------------------------------------------
            */

            $table->text('message')->nullable();


            /*
            |--------------------------------------------------------------------------
            | Traitement administratif
            |--------------------------------------------------------------------------
            */

            $table->string('status')
                ->default('pending');

            $table->text('admin_note')
                ->nullable();


            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('preinscriptions');
    }
};