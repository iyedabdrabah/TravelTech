<?php

namespace App\Entity;

use Doctrine\Common\Collections\ArrayCollection;
use Doctrine\Common\Collections\Collection;
use Doctrine\ORM\Mapping as ORM;

/**
 * @ORM\Entity
 */
class Itinerary
{
    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     */
    private ?int $id = null;

    /** @ORM\OneToOne(targetEntity="Trip", mappedBy="itinerary") */
    private ?Trip $trip = null;

    /** @ORM\Column(type="text", nullable=true) */
    private ?string $summary = null;

    /**
     * @var Collection<int, ItineraryDay>
     * @ORM\OneToMany(targetEntity="ItineraryDay", mappedBy="itinerary", cascade={"persist", "remove"}, orphanRemoval=true)
     * @ORM\OrderBy({"dayNumber"="ASC"})
     */
    private Collection $days;

    public function __construct()
    {
        $this->days = new ArrayCollection();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTrip(): ?Trip
    {
        return $this->trip;
    }

    public function setTrip(?Trip $trip): self
    {
        $this->trip = $trip;

        return $this;
    }

    public function getSummary(): ?string
    {
        return $this->summary;
    }

    public function setSummary(?string $summary): self
    {
        $this->summary = $summary;

        return $this;
    }

    /** @return Collection<int, ItineraryDay> */
    public function getDays(): Collection
    {
        return $this->days;
    }

    public function addDay(ItineraryDay $day): self
    {
        if (!$this->days->contains($day)) {
            $this->days->add($day);
            $day->setItinerary($this);
        }

        return $this;
    }
}
