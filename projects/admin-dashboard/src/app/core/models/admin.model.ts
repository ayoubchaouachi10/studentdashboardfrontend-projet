// projects/admin-dashboard/src/app/core/models/admin.model.ts

export type StatutStage = 'EN_COURS' | 'VALIDE' | 'REJETE' | 'A_CORRIGER' | 'SOUMIS';

export interface Etudiant {
  id: number;
  numeroInscription: string;
  nomComplet: string;
  email: string;
  telephone: string;
  dateNaissance: string;       // ISO string from backend
  specialite: string;
  niveau: string;              // ex: "Licence", "1", "2", ...
  statut: string;              // label or enum, we’ll just display it
  typeStage?: string;
  dateDebutStage?: string;
  dateFinStage?: string;
  nomEntreprise?: string;
  tuteurEntreprise?: string;
  emailTuteur?: string;
}

export interface Rapport {
  id: number;
  nomFichier: string;
  dateDepot: string;
  tailleOctets: number;
  statut: 'SOUMIS' | 'VALIDE' | 'REJETE' | 'A_CORRIGER';
  typeFichier?: string;
}

export type NotificationType = 'INFO' | 'ALERTE' | 'RAPPEL';

export interface Notification {
  id: number;
  titre: string;
  message: string;
  type: NotificationType;
  dateCreation: string;
  lue: boolean;
  etudiantId: number;
}
