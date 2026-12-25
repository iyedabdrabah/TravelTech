<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

/**
 * @ORM\Entity
 * @ORM\Table(uniqueConstraints={@ORM\UniqueConstraint(name="uniq_destination_name_country", columns={"name", "country"})})
 */
class Destination
{
    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     */
    private ?int $id = null;

    /** @ORM\Column(type="string", length=150) */
    private string $name = '';

    /** @ORM\Column(type="string", length=100) */
    private string $country = '';

    /** @ORM\Column(type="text", nullable=true) */
    private ?string $description = null;

    /** @ORM\Column(type="string", length=100, nullable=true) */
    private ?string $bestSeason = null;

    /** @ORM\Column(type="float", nullable=true) */
    private ?float $averageDailyCost = null;

    /**
     * @var string[]
     * @ORM\Column(type="json")
     */
    private array $tags = [];

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function setName(string $name): self
    {
        $this->name = $name;

        return $this;
    }

    public function getCountry(): string
    {
        return $this->country;
    }

    public function setCountry(string $country): self
    {
        $this->country = $country;

        return $this;
    }

    public function getDescription(): ?string
    {
        return $this->description;
    }

    public function setDescription(?string $description): self
    {
        $this->description = $description;

        return $this;
    }

    public function getBestSeason(): ?string
    {
        return $this->bestSeason;
    }

    public function setBestSeason(?string $bestSeason): self
    {
        $this->bestSeason = $bestSeason;

        return $this;
    }

    public function getAverageDailyCost(): ?float
    {
        return $this->averageDailyCost;
    }

    public function setAverageDailyCost(?float $averageDailyCost): self
    {
        $this->averageDailyCost = $averageDailyCost;

        return $this;
    }

    /** @return string[] */
    public function getTags(): array
    {
        return $this->tags;
    }

    /** @param string[] $tags */
    public function setTags(array $tags): self
    {
        $this->tags = array_values($tags);

        return $this;
    }
}
