<?php

namespace App;

use Symfony\Bundle\FrameworkBundle\Kernel\MicroKernelTrait;
use Symfony\Component\HttpKernel\Kernel as BaseKernel;

class Kernel extends BaseKernel
{
    use MicroKernelTrait;

    public function getCacheDir(): string
    {
        return $this->writableDir($this->getProjectDir().'/var/cache/'.$this->environment, 'cache');
    }

    public function getLogDir(): string
    {
        return $this->writableDir($this->getProjectDir().'/var/log', 'log');
    }

    private function writableDir(string $preferred, string $kind): string
    {
        if (!is_dir($preferred)) {
            @mkdir($preferred, 0777, true);
        }
        if (is_dir($preferred) && is_writable($preferred)) {
            return $preferred;
        }
        $fallback = sys_get_temp_dir().DIRECTORY_SEPARATOR.'traveltech-'.md5($this->getProjectDir())
            .DIRECTORY_SEPARATOR.$kind.DIRECTORY_SEPARATOR.$this->environment;
        if (!is_dir($fallback)) {
            @mkdir($fallback, 0777, true);
        }
        return $fallback;
    }
}