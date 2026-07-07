<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SpecialiteController;
use App\Http\Controllers\Api\MedecinController;
use App\Http\Controllers\Api\PatientController;
use App\Http\Controllers\Api\DisponibiliteController;
use App\Http\Controllers\Api\RendezVousController;
use Illuminate\Support\Facades\Route;

// Routes publiques
Route::get('/stats', function () {
    return [
        'medecins' => \App\Models\Medecin::count(),
        'patients' => \App\Models\Patient::count(),
        'rendezVous' => \App\Models\RendezVous::count(),
    ];
});

Route::get('/specialites', [SpecialiteController::class, 'index']);
Route::get('/specialites/{id}', [SpecialiteController::class, 'show']);

Route::get('/medecins', [MedecinController::class, 'index']);
Route::get('/medecins/{id}', [MedecinController::class, 'show']);
Route::get('/medecins/{id}/disponibilites', [MedecinController::class, 'disponibilites']);

// Routes protégées par authentification
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
    
    // Rendez-vous
    Route::post('/rendez-vous', [RendezVousController::class, 'store']);
    Route::get('/rendez-vous', [RendezVousController::class, 'index']);
    Route::put('/rendez-vous/{id}', [RendezVousController::class, 'update']);
    Route::delete('/rendez-vous/{id}', [RendezVousController::class, 'destroy']);
    
    // Patient
    Route::get('/patient/profil', [PatientController::class, 'profil']);
    Route::put('/patient/profil', [PatientController::class, 'update']);
});

// Routes d'authentification
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);