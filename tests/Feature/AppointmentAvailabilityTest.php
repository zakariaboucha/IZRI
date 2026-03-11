<?php

namespace Tests\Feature;

use App\Models\Appointment;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AppointmentAvailabilityTest extends TestCase
{
    use RefreshDatabase;

    public function test_can_get_booked_slots()
    {
        $user = User::factory()->create();
        $date = '2026-04-01';

        Appointment::factory()->create([
            'user_id' => $user->id,
            'date' => $date,
            'time' => '10:00:00',
            'status' => 'confirmed'
        ]);

        Appointment::factory()->create([
            'user_id' => $user->id,
            'date' => $date,
            'time' => '14:00:00',
            'status' => 'pending'
        ]);

        Appointment::factory()->create([
            'user_id' => $user->id,
            'date' => $date,
            'time' => '16:00:00',
            'status' => 'canceled'
        ]);

        $response = $this->getJson("/api/appointments/booked-slots?date={$date}");

        $response->assertStatus(200);
        $response->assertJson(['10:00', '14:00']);
        $response->assertJsonMissing(['16:00']);
    }

    public function test_cannot_book_already_taken_slot()
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');

        $date = '2026-04-01';
        $time = '10:00:00';

        Appointment::factory()->create([
            'user_id' => User::factory()->create()->id,
            'date' => $date,
            'time' => $time,
            'status' => 'confirmed'
        ]);

        $response = $this->postJson('/api/appointments', [
            'date' => $date,
            'time' => $time,
            'type' => 'Eye Test',
            'notes' => 'Some notes'
        ]);

        $response->assertStatus(422);
        $response->assertJson(['message' => 'This time slot is already booked.']);
    }

    public function test_can_book_available_slot()
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');

        $date = '2026-04-01';
        $time = '11:00:00';

        $response = $this->postJson('/api/appointments', [
            'date' => $date,
            'time' => $time,
            'type' => 'Eye Test',
            'notes' => 'Some notes'
        ]);

        $response->assertStatus(200);
        $response->assertJsonPath('appointment.time', '11:00:00');
    }
}
