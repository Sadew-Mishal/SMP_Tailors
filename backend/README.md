# Backend

Laravel REST API for Your Tailor Shop.

Setup:

1. composer install
2. cp .env.example .env
3. php artisan key:generate
4. php artisan storage:link
5. php artisan migrate --seed
6. php artisan serve --host=127.0.0.1 --port=8000

Default login: admin@tailorshop.test / Password123!.

Note: the backend targets Laravel 12 because current Composer security policy blocks the older Laravel 11 range.
