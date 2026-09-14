<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $table) {
            $table->id();

            /*
            |--------------------------------------------------------------------------
            | IDENTITÉ
            |--------------------------------------------------------------------------
            */

            $table->string('school_name')
                ->default('Complexe Scolaire Bilingue EMGE');

            $table->string('school_short_name')
                ->default('E.M.G.E.');

            $table->string('slogan')
                ->nullable();

            $table->string('logo')
                ->nullable();


            /*
            |--------------------------------------------------------------------------
            | CONTACT
            |--------------------------------------------------------------------------
            */

            $table->string('email')
                ->nullable();

            $table->string('phone')
                ->nullable();

            $table->string('phone_secondary')
                ->nullable();

            $table->text('address')
                ->nullable();

            $table->string('city')
                ->nullable();

            $table->string('country')
                ->default('Togo');


            /*
            |--------------------------------------------------------------------------
            | HORAIRES
            |--------------------------------------------------------------------------
            */

            $table->string('opening_hours')
                ->nullable();


            /*
            |--------------------------------------------------------------------------
            | RÉSEAUX SOCIAUX
            |--------------------------------------------------------------------------
            */

            $table->string('facebook')
                ->nullable();

            $table->string('instagram')
                ->nullable();

            $table->string('youtube')
                ->nullable();

            $table->string('whatsapp')
                ->nullable();


            /*
            |--------------------------------------------------------------------------
            | INFORMATIONS DU SITE
            |--------------------------------------------------------------------------
            */

            $table->text('footer_description')
                ->nullable();

            $table->timestamps();
        });
    }


    public function down(): void
    {
        Schema::dropIfExists('settings');
    }
};