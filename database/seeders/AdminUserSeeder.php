<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

/**
 * Crée les comptes administrateurs initiaux.
 *
 * Aucun mot de passe n'est écrit dans le code :
 * - si SEED_ADMIN_PASSWORD est défini dans .env, il est utilisé ;
 * - sinon un mot de passe aléatoire est généré et affiché UNE fois
 *   dans le terminal.
 *
 * Les comptes déjà existants ne sont jamais modifiés : relancer le
 * seeder ne réinitialise donc pas les mots de passe en production.
 */
class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        $accounts = [
            [
                'email' => 'fondatrice@emge.tg',
                'name' => 'Fondatrice EMGE',
                'role' => 'super_admin',
            ],
            [
                'email' => 'secretariat@emge.tg',
                'name' => 'Secrétariat EMGE',
                'role' => 'secretary',
            ],
        ];

        foreach ($accounts as $account) {
            if (User::where('email', $account['email'])->exists()) {
                $this->command?->info("Compte {$account['email']} déjà présent : inchangé.");

                continue;
            }

            $password = env('SEED_ADMIN_PASSWORD') ?: Str::password(16);

            User::create([
                'name' => $account['name'],
                'email' => $account['email'],
                'password' => Hash::make($password),
                'role' => $account['role'],
                'is_active' => true,
            ]);

            $this->command?->warn("Compte {$account['email']} créé. Mot de passe : {$password}");
            $this->command?->warn('Notez-le maintenant et changez-le après la première connexion.');
        }
    }
}
