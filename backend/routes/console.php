<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('tailor:about', function () {
    $this->info('Your Tailor Shop API is ready.');
});