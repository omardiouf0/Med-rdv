<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Notification extends Model
{
    protected $fillable = [
        'user_id',
        'message',
        'lu'
    ];

    protected $casts = [
        'lu' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function estLue()
    {
        return $this->lu === true;
    }

    public function marquerCommeLue()
    {
        $this->lu = true;
        $this->save();
    }
}