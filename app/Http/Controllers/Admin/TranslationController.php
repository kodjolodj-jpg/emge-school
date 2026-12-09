<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\AutoTranslator;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use RuntimeException;

/**
 * Bouton « Traduire automatiquement » des formulaires de l'admin.
 */
class TranslationController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'texts' => ['required', 'array', 'max:10'],
            'texts.*' => ['nullable', 'string', 'max:20000'],
        ]);

        try {
            return response()->json(['translations' => AutoTranslator::toEnglish($validated['texts'])]);
        } catch (RuntimeException $e) {
            return response()->json(['message' => $e->getMessage()], 422);
        }
    }
}
