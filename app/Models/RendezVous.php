<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RendezVous extends Model
{
    protected $fillable = [
        'patient_id',
        'medecin_id',
        'disponibilite_id',
        'date',
        'heure',
        'motif',
        'statut'
    ];

    public function patient()
    {
        return $this->belongsTo(Patient::class);
    }

    public function medecin()
    {
        return $this->belongsTo(Medecin::class);
    }

    public function disponibilite()
    {
        return $this->belongsTo(Disponibilite::class);
    }

    public function estEnAttente()
    {
        return $this->statut === 'en_attente';
    }

    public function estConfirme()
    {
        return $this->statut === 'confirme';
    }

    public function estAnnule()
    {
        return $this->statut === 'annule';
    }

    public function estRefuse()
    {
        return $this->statut === 'refuse';
    }

    public function estEffectue()
    {
        return $this->statut === 'effectue';
    }
}