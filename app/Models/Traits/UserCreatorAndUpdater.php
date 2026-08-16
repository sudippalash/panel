<?php

namespace App\Models\Traits;

use App\Models\User;
use Illuminate\Support\Facades\Auth;

trait UserCreatorAndUpdater
{
    protected static function bootUserCreatorAndUpdater()
    {
        static::creating(function ($model) {
            if ($user = Auth::guard('web')->user()) {
                $model->created_by = $user->id;
            }
        });

        static::updating(function ($model) {
            if ($user = Auth::guard('web')->user()) {
                $model->updated_by = $user->id;
            }
        });
    }

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater()
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
