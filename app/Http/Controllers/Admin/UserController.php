<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Password;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        $users = User::query()
            ->orderBy('name')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'is_active' => $user->is_active,
                    'created_at' => $user->created_at?->format('Y-m-d H:i'),
                ];
            });

        return Inertia::render(
            'Admin/Utilisateurs/Index',
            [
                'users' => $users,
            ]
        );
    }


    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:150',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],

            'password' => [
                'required',
                'string',
                Password::defaults(),
                'confirmed',
            ],

            'role' => [
                'required',
                Rule::in([
                    'super_admin',
                    'secretary',
                ]),
            ],
        ]);


        User::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'password' => Hash::make(
                $validated['password']
            ),
            'role' => $validated['role'],
            'is_active' => true,
        ]);


        return back()->with(
            'success',
            'Utilisateur créé avec succès.'
        );
    }


    public function update(
        Request $request,
        User $user
    ) {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:150',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                Rule::unique(
                    'users',
                    'email'
                )->ignore(
                        $user->id
                    ),
            ],

            'role' => [
                'required',
                Rule::in([
                    'super_admin',
                    'secretary',
                ]),
            ],

            'is_active' => [
                'required',
                'boolean',
            ],

            'password' => [
                'nullable',
                'string',
                Password::defaults(),
                'confirmed',
            ],
        ]);


        if (
            $request->user()->id === $user->id
            &&
            !$validated['is_active']
        ) {
            return back()->withErrors([
                'user' =>
                    'Vous ne pouvez pas désactiver votre propre compte.',
            ]);
        }


        if (
            $request->user()->id === $user->id
            &&
            $validated['role'] !== $user->role
        ) {
            return back()->withErrors([
                'user' =>
                    'Vous ne pouvez pas modifier votre propre rôle.',
            ]);
        }


        $data = [
            'name' =>
                $validated['name'],

            'email' =>
                $validated['email'],

            'role' =>
                $validated['role'],

            'is_active' =>
                $validated['is_active'],
        ];


        if (
            !empty(
            $validated['password']
        )
        ) {
            $data['password'] =
                Hash::make(
                    $validated['password']
                );
        }


        if (
            $user->role === 'super_admin'
            &&
            (
                $validated['role'] !== 'super_admin'
                ||
                !$validated['is_active']
            )
        ) {
            $activeSuperAdmins =
                User::query()
                    ->where(
                        'role',
                        'super_admin'
                    )
                    ->where(
                        'is_active',
                        true
                    )
                    ->count();

            if ($activeSuperAdmins <= 1) {
                return back()->withErrors([
                    'user' =>
                        'Le dernier super administrateur actif ne peut pas être désactivé ou rétrogradé.',
                ]);
            }
        }


        $user->update(
            $data
        );


        return back()->with(
            'success',
            'Utilisateur mis à jour.'
        );
    }


    public function destroy(
        Request $request,
        User $user
    ) {
        if ($request->user()->id === $user->id) {
            return back()->withErrors([
                'user' =>
                    'Vous ne pouvez pas supprimer votre propre compte.',
            ]);
        }


        if (
            $user->role === 'super_admin'
            &&
            $user->is_active
        ) {
            $activeSuperAdmins =
                User::query()
                    ->where(
                        'role',
                        'super_admin'
                    )
                    ->where(
                        'is_active',
                        true
                    )
                    ->count();

            if ($activeSuperAdmins <= 1) {
                return back()->withErrors([
                    'user' =>
                        'Le dernier super administrateur actif ne peut pas être supprimé.',
                ]);
            }
        }


        $user->delete();


        return back()->with(
            'success',
            'Utilisateur supprimé.'
        );
    }
}