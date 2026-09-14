<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SettingController extends Controller
{
    /*
    |--------------------------------------------------------------------------
    | PAGE PARAMÈTRES
    |--------------------------------------------------------------------------
    */

    public function edit()
    {
        $settings = Setting::current();


        return Inertia::render(
            'Admin/Parametres/Index',
            [
                'settings' => [
                    'school_name' =>
                        $settings->school_name,

                    'school_short_name' =>
                        $settings->school_short_name,

                    'slogan' =>
                        $settings->slogan,

                    'logo' =>
                        $settings->logo,

                    'email' =>
                        $settings->email,

                    'phone' =>
                        $settings->phone,

                    'phone_secondary' =>
                        $settings->phone_secondary,

                    'address' =>
                        $settings->address,

                    'city' =>
                        $settings->city,

                    'country' =>
                        $settings->country,

                    'opening_hours' =>
                        $settings->opening_hours,

                    'facebook' =>
                        $settings->facebook,

                    'instagram' =>
                        $settings->instagram,

                    'youtube' =>
                        $settings->youtube,

                    'whatsapp' =>
                        $settings->whatsapp,

                    'footer_description' =>
                        $settings->footer_description,
                ],
            ]
        );
    }


    /*
    |--------------------------------------------------------------------------
    | MISE À JOUR
    |--------------------------------------------------------------------------
    */

    public function update(
        Request $request
    ) {
        $settings =
            Setting::current();


        $validated =
            $request->validate([
                'school_name' => [
                    'required',
                    'string',
                    'max:255',
                ],

                'school_short_name' => [
                    'required',
                    'string',
                    'max:50',
                ],

                'slogan' => [
                    'nullable',
                    'string',
                    'max:255',
                ],

                'email' => [
                    'nullable',
                    'email',
                    'max:255',
                ],

                'phone' => [
                    'nullable',
                    'string',
                    'max:50',
                ],

                'phone_secondary' => [
                    'nullable',
                    'string',
                    'max:50',
                ],

                'address' => [
                    'nullable',
                    'string',
                    'max:500',
                ],

                'city' => [
                    'nullable',
                    'string',
                    'max:100',
                ],

                'country' => [
                    'nullable',
                    'string',
                    'max:100',
                ],

                'opening_hours' => [
                    'nullable',
                    'string',
                    'max:255',
                ],

                'facebook' => [
                    'nullable',
                    'url',
                    'max:500',
                ],

                'instagram' => [
                    'nullable',
                    'url',
                    'max:500',
                ],

                'youtube' => [
                    'nullable',
                    'url',
                    'max:500',
                ],

                'whatsapp' => [
                    'nullable',
                    'string',
                    'max:100',
                ],

                'footer_description' => [
                    'nullable',
                    'string',
                    'max:1000',
                ],

                'logo' => [
                    'nullable',
                    'image',
                    'mimes:jpg,jpeg,png,webp',
                    'max:5120',
                ],
            ]);


        /*
        |--------------------------------------------------------------------------
        | LOGO
        |--------------------------------------------------------------------------
        */

        $logoPath =
            $settings->logo;


        if (
            $request->hasFile('logo')
        ) {
            if ($settings->logo) {
                Storage::disk('public')
                    ->delete(
                        $settings->logo
                    );
            }


            $logoPath =
                $request
                    ->file('logo')
                    ->store(
                        'settings',
                        'public'
                    );
        }


        /*
        |--------------------------------------------------------------------------
        | ENREGISTREMENT
        |--------------------------------------------------------------------------
        */

        unset(
            $validated['logo']
        );


        $settings->update([
            ...$validated,
            'logo' =>
                $logoPath,
        ]);


        return back()->with(
            'success',
            'Les paramètres de l’établissement ont été mis à jour.'
        );
    }
}