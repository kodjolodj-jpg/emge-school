<?php

namespace App\Console\Commands;

use App\Models\Visite;
use Carbon\Carbon;
use Illuminate\Console\Command;

class CompletePastVisits extends Command
{
    protected $signature =
        'visites:complete-past';

    protected $description =
        'Marque automatiquement comme terminées les visites dont le rendez-vous est passé';


    public function handle(): int
    {
        $visites = Visite::query()
            ->where(
                'status',
                'confirmed'
            )
            ->whereNotNull(
                'confirmed_date'
            )
            ->whereNotNull(
                'confirmed_time'
            )
            ->get();


        $completed = 0;


        foreach ($visites as $visite) {

            $appointment =
                Carbon::parse(
                    $visite
                        ->confirmed_date
                        ->format('Y-m-d')
                    . ' '
                    . $visite
                        ->confirmed_time
                );


            if (
                $appointment->isPast()
            ) {

                $visite->update([
                    'status' =>
                        'completed',
                ]);

                $completed++;
            }
        }


        $this->info(
            "{$completed} visite(s) marquée(s) comme terminée(s)."
        );


        return self::SUCCESS;
    }
}