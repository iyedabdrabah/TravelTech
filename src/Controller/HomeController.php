<?php

namespace App\Controller;

use Symfony\Component\HttpFoundation\RedirectResponse;

final class HomeController
{
    public function __invoke(): RedirectResponse
    {
        return new RedirectResponse('/app/');
    }
}
