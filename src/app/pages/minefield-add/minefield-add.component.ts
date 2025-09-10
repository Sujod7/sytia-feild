// التصحيح الكامل:
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MinefieldService } from '../../services/minefield.service';
import { AuthService } from '../../services/auth.service';
import { IMinefield } from '../../models/minefield.model';

@Component({
  selector: 'app-minefield-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './minefield-add.html',
  styleUrls: ['./minefield-add.css']
})
export class MinefieldAddComponent implements OnInit {
  addForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private service: MinefieldService, // ← سيتم حقنه بشكل صحيح الآن
    private router: Router,
    private auth: AuthService // ← سيتم حقنه بشكل صحيح الآن
  ) {
    this.addForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      latitude: ['', Validators.required],
      longitude: ['', Validators.required],
      imageUrl: [''],
      isVerified: [false],
      addedByUserId: ['']
    });
  }

  ngOnInit(): void {
    const userId = this.auth.getUserId();
    if (userId) {
      this.addForm.patchValue({ addedByUserId: userId });
    }
  }

  onSubmit() {
    const userId = this.addForm.get('addedByUserId')?.value;
    if (!userId) {
      console.error('❌ فشل الإضافة: لا يوجد معرف مستخدم. يرجى تسجيل الدخول أولاً.');
      return;
    }

    if (!this.addForm.valid) return;
    this.isSubmitting = true;

    this.service.add(this.addForm.value).subscribe({
      next: () => {
        this.router.navigate(['/minefields']);
        this.isSubmitting = false;
      },
      error: (err: any) => {
        console.error('❌ فشل الإضافة:', err);
        this.isSubmitting = false;
      }
    });
  }
}