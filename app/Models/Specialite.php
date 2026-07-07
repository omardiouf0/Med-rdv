<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Specialite extends Model
{
    protected $fillable = ['nom'];

    public $timestamps = false; // Pas de created_at/updated_at dans cette table

    public function medecins()
    {
        return $this->hasMany(Medecin::class);
    }
}