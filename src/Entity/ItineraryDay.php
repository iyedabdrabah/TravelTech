<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

/**
 * @ORM\Entity
 */
class ItineraryDay
{
    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     */
    private ?int $id = null;

    /**
     * @ORM\ManyToOne(targetEntity="Itinerary", inversedBy="days")
     * @ORM\JoinColumn(nullable=false, onDelete="CASCADE")
     */
    private Itinerary $itinerary;

    /** @ORM\Column(type="integer") */
    private int $dayNumber = 1;

    /** @ORM\Column(type="string", length=200) */
    private string $title = '';

    /** @ORM\Column(type="string", length=150, nullable=true) */
    private ?string $location = null;

    /** @ORM\Column(type="text", nullable=true) */
    private ?string $description = null;

    /**
     * @var string[]
     * @ORM\Column(type="json")
     */
    private array $activities = [];

    /** @ORM\Column(type="float") */
    private float $estimatedCost = 0.0;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getItinerary(): Itinerary
    {
        return $this->itinerary;
    }

    public function setItinerary(Itinerary $itinerary): self
    {
        $this->itinerary = $itinerary;

        return $this;
    }

    public function getDayNumber(): int
    {
        return $this->dayNumber;
    }

    public function setDayNumber(int $dayNumber): self
    {
        $this->dayNumber = $dayNumber;

        return $this;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    public function setTitle(string $title): self
    {
        $this->title = $title;

        return $this;
    }

    public function getLocation(): ?string
    {
        return $this->location;
    }

    public function setLocation(?string $location): self
    {
        $this->location = $location;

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

    /** @return string[] */
    public function getActivities(): array
    {
        return $this->activities;
    }

    /** @param string[] $activities */
    public function setActivities(array $activities): self
    {
        $this->activities = array_values($activities);

        return $this;
    }

    public function getEstimatedCost(): float
    {
        return $this->estimatedCost;
    }

    public function setEstimatedCost(float $estimatedCost): self
    {
        $this->estimatedCost = $estimatedCost;

        return $this;
    }
}
