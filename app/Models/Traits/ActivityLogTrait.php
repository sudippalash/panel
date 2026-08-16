<?php

namespace App\Models\Traits;

use Illuminate\Support\Str;
use Spatie\Activitylog\LogOptions;
use Spatie\Activitylog\Models\Activity;
use Spatie\Activitylog\Models\Concerns\LogsActivity;

trait ActivityLogTrait
{
    use LogsActivity;

    public function getActivitylogOptions(): LogOptions
    {
        $modelName = isset($this->modelName) ? $this->modelName : Str::headline(class_basename(get_class($this)));

        return LogOptions::defaults()
            ->logFillable()
            ->logOnlyDirty()
            ->dontSubmitEmptyLogs()
            ->useLogName($modelName)
            ->setDescriptionForEvent(fn (string $eventName) => "{$modelName} {$eventName}");
    }

    public function tapActivity(Activity $activity)
    {
        // $activity->panel_id = request()->panel_id;
        $activity->ip_address = request()->ip();
    }
}
