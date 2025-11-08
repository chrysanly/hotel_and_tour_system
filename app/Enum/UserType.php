<?php

namespace App\Enum;

enum UserType: int
{
    case USER = 1;
    case HOTEL_VENDOR = 2;
    case TOUR_VENDOR = 3;
    case MIX_VENDOR = 4;

    public function label(): string
    {
        return match ($this) {
            self::USER => 'User',
            self::HOTEL_VENDOR => 'Hotel Package',
            self::TOUR_VENDOR => 'Tour Package',
            self::MIX_VENDOR => 'Multiple Pacakge',
        };
    }

    public static function types(): array
    {
        $types = [];
        foreach (self::cases() as $case) {
            $types[$case->label()] = $case->value;
        }
        return $types;
    }
}
