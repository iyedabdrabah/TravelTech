<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

/**
 * @ORM\Entity
 */
class Trip
{
    public const STATUS_PLANNED = 'planned';
    public const STATUS_ONGOING = 'ongoing';
    public const STATUS_COMPLETED = 'completed';
    public const STATUSES = [self::STATUS_PLANNED, self::STATUS_ONGOING, self::STATUS_COMPLETED];

    /**
     * @ORM\Id
     * @ORM\GeneratedValue
     * @ORM\Column(type="integer")
     */
    private ?int $id = null;

    /**
     * @ORM\ManyToOne(targetEntity="User")
     * @ORM\JoinColumn(nullable=false, onDelete="CASCADE")
     */
    private User $user;

    /** @ORM\Column(type="string", length=200) */
    private string $title = '';

    /** @ORM\Column(type="string", length=100) */
    private string $country = '';

    /** @ORM\Column(type="integer") */
    private int $days = 1;

    /** @ORM\Column(type="float") */
    private float $budget = 0.0;

    /** @ORM\Column(type="string", length=3) */
    private string $currency = 'EUR';

    /**
     * @var string[]
     * @ORM\Column(type="json")
     */
    private array $interests = [];

    /** @ORM\Column(type="float") */
    private float $estimatedTotal = 0.0;

    /**
     * @var string[]
     * @ORM\Column(type="json")
     */
    private array $tips = [];

    /** @ORM\Column(type="string", length=20) */
    private string $status = self::STATUS_PLANNED;

    /** @ORM\Column(type="datetime_immutable") */
    private \DateTimeImmutable $createdAt;

    /**
     * @ORM\OneToOne(targetEntity="Itinerary", inversedBy="trip", cascade={"persist", "remove"})
     * @ORM\JoinColumn(onDelete="SET NULL")
     */
    private ?Itinerary $itinerary = null;

    public function __construct()
    {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): User
    {
        return $this->user;
    }

    public function setUser(User $user): self
    {
        $this->user = $user;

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

    public function getCountry(): string
    {
        return $this->country;
    }

    public function setCountry(string $country): self
    {
        $this->country = $country;

        return $this;
    }

    public function getDays(): int
    {
        return $this->days;
    }

    public function setDays(int $days): self
    {
        $this->days = $days;

        return $this;
    }

    public function getBudget(): float
    {
        return $this->budget;
    }

    public function setBudget(float $budget): self
    {
        $this->budget = $budget;

        return $this;
    }

    public function getCurrency(): string
    {
        return $this->currency;
    }

    public function setCurrency(string $currency): self
    {
        $this->currency = $currency;

        return $this;
    }

    /** @return string[] */
    public function getInterests(): array
    {
        return $this->interests;
    }

    /** @param string[] $interests */
    public function setInterests(array $interests): self
    {
        $this->interests = array_values($interests);

        return $this;
    }

    public function getEstimatedTotal(): float
    {
        return $this->estimatedTotal;
    }

    public function setEstimatedTotal(float $estimatedTotal): self
    {
        $this->estimatedTotal = $estimatedTotal;

        return $this;
    }

    public function isWithinBudget(): bool
    {
        return $this->estimatedTotal <= $this->budget;
    }

    /** @return string[] */
    public function getTips(): array
    {
        return $this->tips;
    }

    /** @param string[] $tips */
    public function setTips(array $tips): self
    {
        $this->tips = array_values($tips);

        return $this;
    }

    public function getStatus(): string
    {
        return $this->status;
    }

    public function setStatus(string $status): self
    {
        $this->status = $status;

        return $this;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function getItinerary(): ?Itinerary
    {
        return $this->itinerary;
    }

    public function setItinerary(?Itinerary $itinerary): self
    {
        $this->itinerary = $itinerary;
        if (null !== $itinerary) {
            $itinerary->setTrip($this);
        }

        return $this;
    }
}
