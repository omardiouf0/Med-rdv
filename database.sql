-- =====================================================================
-- MediRDV - Schéma de base de données PostgreSQL
-- À exécuter dans pgAdmin (Query Tool) sur une base vide
-- =====================================================================

-- Nettoyage (utile si vous relancez le script pendant le développement)
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS rendez_vous CASCADE;
DROP TABLE IF EXISTS disponibilites CASCADE;
DROP TABLE IF EXISTS patients CASCADE;
DROP TABLE IF EXISTS medecins CASCADE;
DROP TABLE IF EXISTS specialites CASCADE;
DROP TABLE IF EXISTS users CASCADE;

DROP TYPE IF EXISTS role_utilisateur;
DROP TYPE IF EXISTS statut_disponibilite;
DROP TYPE IF EXISTS statut_rendez_vous;
DROP TYPE IF EXISTS sexe_patient;

-- =====================================================================
-- Types énumérés
-- =====================================================================

CREATE TYPE role_utilisateur AS ENUM ('administrateur', 'medecin', 'patient');

CREATE TYPE sexe_patient AS ENUM ('M', 'F');

CREATE TYPE statut_disponibilite AS ENUM ('disponible', 'reserve');

CREATE TYPE statut_rendez_vous AS ENUM (
    'en_attente', 'confirme', 'refuse', 'annule', 'effectue'
);

-- =====================================================================
-- Table users
-- =====================================================================
CREATE TABLE users (
    id              BIGSERIAL PRIMARY KEY,
    nom             VARCHAR(100)      NOT NULL,
    prenom          VARCHAR(100)      NOT NULL,
    email           VARCHAR(150)      NOT NULL UNIQUE,
    telephone       VARCHAR(20),
    mot_de_passe    VARCHAR(255)      NOT NULL,
    role            role_utilisateur  NOT NULL,
    created_at      TIMESTAMP         NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP         NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users (email);
CREATE INDEX idx_users_role  ON users (role);

-- =====================================================================
-- Table specialites
-- =====================================================================
CREATE TABLE specialites (
    id      SERIAL PRIMARY KEY,
    nom     VARCHAR(100) NOT NULL UNIQUE
);

-- =====================================================================
-- Table medecins
-- =====================================================================
CREATE TABLE medecins (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT       NOT NULL UNIQUE
                        REFERENCES users(id) ON DELETE CASCADE,
    specialite_id   INT          NOT NULL
                        REFERENCES specialites(id) ON DELETE RESTRICT,
    numero_ordre    VARCHAR(50)  NOT NULL UNIQUE,
    adresse         VARCHAR(255),
    photo           VARCHAR(255)
);

CREATE INDEX idx_medecins_specialite ON medecins (specialite_id);

-- =====================================================================
-- Table patients
-- =====================================================================
CREATE TABLE patients (
    id              BIGSERIAL PRIMARY KEY,
    user_id         BIGINT        NOT NULL UNIQUE
                        REFERENCES users(id) ON DELETE CASCADE,
    date_naissance  DATE,
    sexe            sexe_patient
);

-- =====================================================================
-- Table disponibilites
-- =====================================================================
CREATE TABLE disponibilites (
    id              BIGSERIAL PRIMARY KEY,
    medecin_id      BIGINT                  NOT NULL
                        REFERENCES medecins(id) ON DELETE CASCADE,
    date            DATE                    NOT NULL,
    heure_debut     TIME                    NOT NULL,
    heure_fin       TIME                    NOT NULL,
    statut          statut_disponibilite    NOT NULL DEFAULT 'disponible',

    CONSTRAINT chk_horaires CHECK (heure_fin > heure_debut)
);

CREATE INDEX idx_disponibilites_medecin_date ON disponibilites (medecin_id, date);

-- =====================================================================
-- Table rendez_vous
-- =====================================================================
CREATE TABLE rendez_vous (
    id                  BIGSERIAL PRIMARY KEY,
    patient_id          BIGINT              NOT NULL
                            REFERENCES patients(id) ON DELETE CASCADE,
    medecin_id          BIGINT              NOT NULL
                            REFERENCES medecins(id) ON DELETE CASCADE,
    disponibilite_id    BIGINT              NOT NULL UNIQUE
                            REFERENCES disponibilites(id) ON DELETE CASCADE,
    date                DATE                NOT NULL,
    heure               TIME                NOT NULL,
    motif               VARCHAR(255),
    statut              statut_rendez_vous  NOT NULL DEFAULT 'en_attente',
    created_at          TIMESTAMP           NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMP           NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_rdv_patient  ON rendez_vous (patient_id);
CREATE INDEX idx_rdv_medecin  ON rendez_vous (medecin_id);
CREATE INDEX idx_rdv_statut   ON rendez_vous (statut);
CREATE INDEX idx_rdv_date     ON rendez_vous (date);

-- =====================================================================
-- Table notifications
-- =====================================================================
CREATE TABLE notifications (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT        NOT NULL
                    REFERENCES users(id) ON DELETE CASCADE,
    message     TEXT          NOT NULL,
    lu          BOOLEAN       NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP     NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_user ON notifications (user_id, lu);

-- =====================================================================
-- Trigger générique pour mettre à jour updated_at automatiquement
-- =====================================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_rdv_updated_at
    BEFORE UPDATE ON rendez_vous
    FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- =====================================================================
-- Données de test (optionnel - à commenter/supprimer en production)
-- =====================================================================
INSERT INTO specialites (nom) VALUES
    ('Cardiologie'), ('Dermatologie'), ('Pédiatrie'), ('Généraliste');

-- Exemple d'un administrateur
INSERT INTO users (nom, prenom, email, telephone, mot_de_passe, role)
VALUES ('Diouf', 'Omar', 'admin@medirdv.sn', '770000000', 'a_remplacer_par_un_hash', 'administrateur');