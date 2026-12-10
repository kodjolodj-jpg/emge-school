<?php

namespace App\Console\Commands;

use App\Support\PreinscriptionFiles;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;

/**
 * Efface les demandes des familles (préinscriptions et leurs pièces, visites,
 * messages, notifications) et remet la numérotation à zéro.
 * Le contenu du site (actualités, événements, galerie, paramètres, comptes,
 * créneaux de visite) n'est pas touché.
 */
class ResetFamilyRequests extends Command
{
    protected $signature = 'emge:reinitialiser {--force : Ne pas demander de confirmation}';

    protected $description = 'Vide les préinscriptions, visites, messages et notifications, et remet les compteurs à zéro';

    /** Ordre de vidage : les tables liées d'abord. */
    public const TABLES = [
        'preinscription_events',
        'preinscription_documents',
        'preinscriptions',
        'visites',
        'contact_messages',
        'notifications',
    ];

    public function handle(): int
    {
        $this->warn('Toutes les préinscriptions (avec leurs pièces jointes), demandes de visite, messages et notifications vont être supprimés.');

        if (! $this->option('force') && ! $this->confirm('Continuer ?')) {
            $this->info('Rien n\'a été supprimé.');

            return self::SUCCESS;
        }

        Schema::disableForeignKeyConstraints();

        try {
            foreach (self::TABLES as $table) {
                if (Schema::hasTable($table)) {
                    // truncate vide la table et remet aussi son compteur d'identifiants à 1.
                    DB::table($table)->truncate();
                    $this->line("  {$table} : vidée");
                }
            }
        } finally {
            Schema::enableForeignKeyConstraints();
        }

        Storage::disk(PreinscriptionFiles::DISK)->deleteDirectory('preinscriptions');

        $this->info('Terminé : le prochain dossier portera le numéro '.sprintf('EMGE-%s-00001', now()->format('Y')).'.');

        return self::SUCCESS;
    }
}
