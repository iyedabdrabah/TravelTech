<?php

namespace App\DataFixtures;

use App\Entity\Destination;
use App\Entity\User;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use Symfony\Component\PasswordHasher\Hasher\UserPasswordHasherInterface;

final class AppFixtures extends Fixture
{
    private UserPasswordHasherInterface $hasher;

    public function __construct(UserPasswordHasherInterface $hasher)
    {
        $this->hasher = $hasher;
    }

    public function load(ObjectManager $manager): void
    {
        $user = (new User())->setEmail('demo@traveltech.tn')->setFullName('Demo User');
        $user->setPassword($this->hasher->hashPassword($user, 'Demo1234!'));
        $manager->persist($user);

        $rows = [
            ['Istanbul', 'Turquie', 'Sainte-Sophie, Mosquée Bleue, Grand Bazar et croisière sur le Bosphore.', 'Avril - Juin', 55, ['histoire', 'culture', 'gastronomie']],
            ['Cappadoce', 'Turquie', 'Cheminées de fées, vallées et vols en montgolfière.', 'Avril - Octobre', 60, ['nature', 'aventure']],
            ['Antalya', 'Turquie', 'Plages turquoise et vieille ville de Kaleiçi.', 'Mai - Octobre', 65, ['plage', 'nature']],
            ['Rome', 'Italie', 'Colisée, Vatican, fontaines et cuisine romaine.', 'Avril - Juin', 90, ['histoire', 'culture', 'gastronomie']],
            ['Florence', 'Italie', 'Berceau de la Renaissance : Offices, Duomo, Toscane.', 'Avril - Juin', 85, ['culture', 'gastronomie']],
            ['Lisbonne', 'Portugal', 'Tramways, miradouros et pastéis de nata.', 'Mai - Octobre', 75, ['culture', 'plage', 'gastronomie']],
            ['Marrakech', 'Maroc', 'Médina, souks colorés et jardin Majorelle.', 'Mars - Mai', 50, ['culture', 'gastronomie']],
            ['Djerba', 'Tunisie', 'Île aux plages dorées, médina de Houmt Souk et artisanat.', 'Mai - Septembre', 45, ['plage', 'culture']],
        ];

        foreach ($rows as $row) {
            list($name, $country, $desc, $season, $cost, $tags) = $row;
            $manager->persist(
                (new Destination())
                    ->setName($name)
                    ->setCountry($country)
                    ->setDescription($desc)
                    ->setBestSeason($season)
                    ->setAverageDailyCost((float) $cost)
                    ->setTags($tags)
            );
        }

        $manager->flush();
    }
}
