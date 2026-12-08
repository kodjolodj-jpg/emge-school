<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Suivi des dossiers de préinscription :
     *  - un numéro de dossier communiqué à la famille (EMGE-2026-00042) ;
     *  - un message destiné à la famille, visible sur la page de suivi ;
     *  - les pièces jointes (acte de naissance, bulletins...) ;
     *  - l'historique du dossier (création, changements de statut, pièces ajoutées).
     */
    public function up(): void
    {
        Schema::table('preinscriptions', function (Blueprint $table) {
            $table->string('reference', 20)->nullable()->unique()->after('id');
            $table->text('parent_message')->nullable()->after('admin_note');
        });

        Schema::create('preinscription_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('preinscription_id')->constrained()->cascadeOnDelete();
            $table->string('type', 40);
            $table->string('original_name');
            $table->string('path');
            $table->string('mime_type', 100)->nullable();
            $table->unsignedInteger('size')->default(0);
            $table->timestamps();
        });

        Schema::create('preinscription_events', function (Blueprint $table) {
            $table->id();
            $table->foreignId('preinscription_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete();
            $table->string('type', 30);
            $table->string('from_status', 30)->nullable();
            $table->string('to_status', 30)->nullable();
            $table->text('message')->nullable();
            $table->timestamps();
        });

        // Numéro de dossier pour les demandes déjà enregistrées.
        DB::table('preinscriptions')->orderBy('id')->each(function ($row) {
            $year = $row->created_at ? substr((string) $row->created_at, 0, 4) : date('Y');

            DB::table('preinscriptions')
                ->where('id', $row->id)
                ->update(['reference' => sprintf('EMGE-%s-%05d', $year, $row->id)]);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('preinscription_events');
        Schema::dropIfExists('preinscription_documents');

        Schema::table('preinscriptions', function (Blueprint $table) {
            $table->dropUnique(['reference']);
            $table->dropColumn(['reference', 'parent_message']);
        });
    }
};
