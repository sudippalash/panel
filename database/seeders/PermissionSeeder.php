<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    private $permissions = [
        'show',
        'create',
        'update',
        'delete',
    ];

    public function run()
    {
        activity()->disableLogging();

        $arrayPermissions = [
            'user' => $this->permissions,
            'role' => $this->permissions,
        ];

        $ids = [];
        if (! empty($arrayPermissions)) {
            foreach ($arrayPermissions as $key => $apArr) {
                foreach ($apArr as $ap) {
                    $permissionData = Permission::updateOrCreate(['module' => $key, 'name' => $ap.' '.$key, 'guard_name' => config('role-creator.auth_guard_name')]);

                    $ids[] = $permissionData->id;
                }
            }
        }

        if (! empty($ids)) {
            Permission::whereNotIn('id', $ids)->delete();
        }
    }
}
