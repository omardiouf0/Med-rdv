<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Disponibilite extends Model
{
    protected $fillable = [
        'medecin_id',
        'date',
        'heure_debut',
        'heure_fin',
        'statut'
    ];

    public function medecin()
    {
        return $this->belongsTo(Medecin::class);
    }

    public function rendezVous()
    {
        return $this->hasOne(RendezVous::class);
    }

    public function estDisponible()
    {
        return $this->statut === 'disponible';
    }

    public function estReserve()
    {
        return $this->statut === 'reserve';
    }
}