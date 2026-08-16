<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        activity()->disableLogging();

        $user = User::updateOrCreate([
            'email' => 'palash.sudip@gmail.com',
        ], [
            'name' => 'Admin',
            'mobile' => '01712960833',
            'email' => 'palash.sudip@gmail.com',
            'email_verified_at' => now(),
            'password' => 12345678,
            'status' => 'ACTIVE',
        ]);
        $user->assignRole('Super Admin');

        $user = User::updateOrCreate([
            'email' => 'admin@gmail.com',
        ], [
            'name' => 'Admin',
            'mobile' => '01610960833',
            'email' => 'admin@gmail.com',
            'email_verified_at' => now(),
            'password' => 12345678,
            'status' => 'ACTIVE',
        ]);
        $user->assignRole('Admin');
    }
}
