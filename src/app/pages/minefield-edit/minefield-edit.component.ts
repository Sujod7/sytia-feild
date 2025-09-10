// src/app/pages/minefield-edit/minefield-edit.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MinefieldService } from '../../services/minefield.service';
import { AuthService } from '../../services/auth.service';
import { IMinefield } from '../../models/minefield.model';

@Component({
  selector: 'app-minefield-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './minefield-edit.html', // تأكد من الاسم
  styleUrls: ['./minefield-edit.css']
})
export class MinefieldEditComponent implements OnInit {
  editForm: FormGroup;
  isSubmitting = false;
  minefieldId!: number;
  role: string = ''; // أضف هذا

  constructor(
    private fb: FormBuilder,
    private minefieldService: MinefieldService,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {
    this.editForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      latitude: ['', [Validators.required, Validators.min(-90), Validators.max(90)]],
      longitude: ['', [Validators.required, Validators.min(-180), Validators.max(180)]],
      imageUrl: [''],
      isVerified: [false]
    });
  }

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.role = this.authService.getRoleFromToken() || ''; // تعيين الدور
    this.minefieldId = +this.route.snapshot.paramMap.get('id')!;
    this.loadMinefieldData();
  }

  loadMinefieldData() {
    this.minefieldService.getAll().subscribe({
      next: (data) => {
        const minefield = data.find(m => m.id === this.minefieldId);
        if (minefield) {
          this.editForm.patchValue(minefield);
        }
      },
      error: (error) => {
        console.error('❌ فشل تحميل البيانات', error);
      }
    });
  }

  onSubmit() {
    if (!this.editForm.valid) return;
    
    this.isSubmitting = true;
    const formData = this.editForm.value;

    this.minefieldService.update(this.minefieldId, formData).subscribe({
      next: () => {
        console.log('✅ تم التعديل بنجاح');
        this.router.navigate(['/minefields']);
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('❌ فشل التعديل:', error);
        this.isSubmitting = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/minefields']);
  }
}