import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StudentService } from '../../../core/services/student.service';
import { StudentProfile } from '../../../core/models/auth.model';

@Component({
  selector: 'app-student-profile-edit',
  templateUrl: './profile-edit.component.html',
  styleUrls: ['./profile-edit.component.css'],
})
export class StudentProfileEditComponent implements OnChanges {
  @Input() profile?: StudentProfile;
  @Output() profileUpdated = new EventEmitter<StudentProfile>();

  editForm: FormGroup;
  saveLoading = false;
  saveMessage = '';

  niveaux = ['1', '2', '3'];
  specialites = ['Informatique', 'Mecatronique', 'Infotronique'];

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService
  ) {
    this.editForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.maxLength(100)]],
      telephone: ['', [Validators.pattern(/^\d{8}$/)]],
      specialite: ['', [Validators.required, Validators.maxLength(100)]],
      niveau: ['', [Validators.required, Validators.pattern(/^[1-3]$/)]],
      nomEntreprise: ['', [Validators.maxLength(100)]],
      tuteurEntreprise: ['', [Validators.maxLength(100)]],
      emailTuteur: ['', [Validators.email]],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['profile'] && this.profile) {
      this.editForm.patchValue({
        fullName: this.profile.fullName || '',
        telephone: this.profile.telephone || '',
        specialite: this.profile.specialite || '',
        niveau: this.profile.niveau || '',
        nomEntreprise: this.profile.nomEntreprise || '',
        tuteurEntreprise: this.profile.tuteurEntreprise || '',
        emailTuteur: this.profile.emailTuteur || '',
      });
    }
  }

  saveProfile(): void {
    if (!this.profile) return;

    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      this.saveMessage = 'Veuillez corriger les erreurs du formulaire.';
      return;
    }

    this.saveLoading = true;
    this.saveMessage = '';

    const raw = this.editForm.value;

    // ne pas envoyer de chaînes vides
    const payload: any = {};
    Object.keys(raw).forEach((key) => {
      const value = (raw as any)[key];
      if (value !== null && value !== undefined && value !== '') {
        payload[key] = value;
      }
    });

    this.studentService.updateProfile(payload).subscribe({
      next: (updatedFromApi) => {
        const merged = {
          ...(this.profile as any),
          ...(updatedFromApi || payload),
        } as StudentProfile;

        this.profileUpdated.emit(merged);
        this.saveLoading = false;
        this.saveMessage = 'Profil mis à jour avec succès.';
      },
      error: (err) => {
        console.error('Erreur update profil', err);
        this.saveLoading = false;

        if (err.status === 400 && err.error) {
          const backend = err.error;

          if (backend.errors && Array.isArray(backend.errors) && backend.errors.length > 0) {
            this.saveMessage = backend.errors
              .map((e: any) => `• ${e.message}`)
              .join(' | ');
          } else if (backend.message) {
            this.saveMessage = backend.message;
          } else {
            this.saveMessage =
              'Données invalides. Merci de vérifier le formulaire.';
          }
        } else {
          this.saveMessage =
            err?.error?.message ||
            err?.message ||
            "Erreur lors de la mise à jour du profil.";
        }
      },
    });
  }
}
