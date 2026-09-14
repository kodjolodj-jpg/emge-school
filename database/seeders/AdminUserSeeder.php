<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            [
                'email' => 'fondatrice@emge.tg',
            ],
            [
                'name' => 'Fondatrice EMGE',
                'password' => Hash::make('ChangeMoi123!'),
                'role' => 'super_admin',
            ]
        );

        User::updateOrCreate(
            [
                'email' => 'secretariat@emge.tg',
            ],
            [
                'name' => 'Secrétariat EMGE',
                'password' => Hash::make('ChangeMoi123!'),
                'role' => 'secretary',
            ]
        );
    }
}