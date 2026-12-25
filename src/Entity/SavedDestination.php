<?php

namespace App\Entity;

use Doctrine\ORM\Mapping as ORM;

/**
 * @ORM\Entity
 * @ORM\Table(uniqueConstraints={@ORM\UniqueConstraint(name="uniq_saved_user_destination", columns={"user_id", "destination_id"})})
 */
class SavedDestination
{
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

    /**
     * @ORM\ManyToOne(targetEntity="Destination")
     * @ORM\JoinColumn(nullable=false, onDelete="CASCADE")
     */
    private Destination $destination;

    /** @ORM\Column(type="datetime_immutable") */
    private \DateTimeImmutable $savedAt;

    public function __construct(User $user, Destination $destination)
    {
        $this->user = $user;
        $this->destination = $destination;
        $this->savedAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getUser(): User
    {
        return $this->user;
    }

    public function getDestination(): Destination
    {
        return $this->destination;
    }

    public function getSavedAt(): \DateTimeImmutable
    {
        return $this->savedAt;
    }
}
