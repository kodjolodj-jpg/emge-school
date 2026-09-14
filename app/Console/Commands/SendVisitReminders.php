<?php

namespace App\Console\Commands;

use App\Models\User;
use App\Models\Visite;
use App\Notifications\VisiteReminderNotification;
use Carbon\Carbon;
use Illuminate\Console\Command;

class SendVisitReminders extends Command
{
    protected $signature =
        'visites:send-reminders';


    protected $description =
        'Envoie un rappel aux administrateurs quelques heures avant une visite';


    public function handle(): int
    {
        /*
        |--------------------------------------------------------------------------
        | Utilisateurs qui recevront les notifications
        |--------------------------------------------------------------------------
        */

        $recipients = User::query()
            ->where(
                'is_active',
                true
            )
            ->whereIn(
                'role',
                [
                    'secretary',
                    'super_admin',
                ]
            )
            ->get();


        if ($recipients->isEmpty()) {

            $this->info(
                'Aucun utilisateur disponible pour recevoir les rappels.'
            );
            return self::SUCCESS;
        }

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
            ->whereNull(
                'reminder_sent_at'
            )
            ->get();
        $sent = 0;


        foreach (
            $visites as $visite
        ) {
            $appointment =
                Carbon::parse(
                    $visite
                        ->confirmed_date
                        ->format(
                            'Y-m-d'
                        )
                    . ' '
                    . $visite
                        ->confirmed_time
                );

            $reminderStart =
                $appointment
                    ->copy()
                    ->subHours(3);

            if (
                now()
                    ->greaterThanOrEqualTo(
                        $reminderStart
                    )
                &&
                now()
                    ->lessThan(
                        $appointment
                    )
            ) {

                foreach (
                    $recipients
                    as $recipient
                ) {

                    $recipient
                        ->notify(
                            new VisiteReminderNotification(
                                $visite
                            )
                        );
                }

                $visite->update([
                    'reminder_sent_at' =>
                        now(),
                ]);


                $sent++;
            }
        }


        $this->info(
            "{$sent} rappel(s) de visite envoyé(s)."
        );
        return self::SUCCESS;
    }
}