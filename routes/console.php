<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Schedule;

Schedule::command('visites:send-reminders')
    ->everyFifteenMinutes();;
    
Schedule::command('visites:complete-past')
    ->everyFifteenMinutes();;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');
