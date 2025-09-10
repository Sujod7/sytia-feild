// src/app/pages/minefields-list/minefields-list.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MinefieldService } from '../../services/minefield.service';
import { AuthService } from '../../services/auth.service';
import { IMinefield } from '../../models/minefield.model';

@Component({
  selector: 'app-minefields-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './minefields-list.html', // تأكد من الاسم
  styleUrls: ['./minefields-list.css']
})
export class MinefieldsListComponent implements OnInit {
  minefields: IMinefield[] = [];
  isLoading = false;
  isAdmin = false; // أضف هذا

  constructor(
    private minefieldService: MinefieldService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    this.isAdmin = this.authService.isAdmin(); // تحقق إذا كان أدمن
    this.loadMinefields();
  }

  loadMinefields() {
    this.isLoading = true;
    this.minefieldService.getAll().subscribe({
      next: (data) => {
        this.minefields = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('❌ فشل تحميل البيانات', error);
        this.isLoading = false;
      }
    });
  }

  // أضف هذه الدوال
  goToAdd() {
    this.router.navigate(['/minefield-add']);
  }

  edit(id: number) {
    this.router.navigate(['/minefield-edit', id]);
  }

  delete(id: number) {
  if (confirm('هل أنت متأكد من الحذف؟')) {
    this.minefieldService.delete(id).subscribe({
      next: () => {
        this.loadMinefields();
        console.log('✅ تم الحذف بنجاح');
      },
      error: (error) => {
        console.error('❌ فشل الحذف', error);
      }
    });
  }
}
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}