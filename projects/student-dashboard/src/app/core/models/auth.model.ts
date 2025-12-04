export interface LoginResponse {
  token: string;
}

export interface StudentProfile {
  id: number;
  numeroInscription: string;
  fullName: string;
  specialite: string;
  niveau: string;

  // Champs supplémentaires (optionnels)
  email?: string;
  telephone?: string;

  statut?: string;
  typeStage?: string;
  nomEntreprise?: string;
  tuteurEntreprise?: string;
  emailTuteur?: string;

  dateDebutStage?: string;
  dateFinStage?: string;
}

/** Rapport de stage */
export interface Rapport {
  id: number;
  titre?: string;
  statut?: string;
  dateDepot?: string;
  nomFichier?: string;
  [key: string]: any;   // au cas où l’API renvoie d’autres champs
}

/** Notification */
export interface Notification {
  id: number;
  message: string;
  dateCreation?: string;
  lue?: boolean;
  [key: string]: any;
}
