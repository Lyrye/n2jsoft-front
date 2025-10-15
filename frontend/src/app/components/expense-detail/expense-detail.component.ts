import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { Expense } from '../../models/expense.model';

@Component({
  selector: 'app-expense-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './expense-detail.component.html',
  styleUrls: ['./expense-detail.component.css']
})
export class ExpenseDetailComponent implements OnInit {
  expense: Expense | undefined;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private expenseService: ExpenseService
  ) {}

  ngOnInit(): void {
    this.loadExpense();
  }

  loadExpense(): void {
    const expenseId = this.route.snapshot.paramMap.get('id');
    if (!expenseId) {
      this.error = 'Expense ID is required';
      this.loading = false;
      return;
    }

    this.expenseService.getExpense(expenseId).subscribe({
      next: (expense) => {
        this.expense = expense;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load expense details';
        this.loading = false;
        console.error(err);
      }
    });
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  formatDateTime(dateString: string): string {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  addSimilarExpense(): void {
    if (this.expense) {
      this.router.navigate(['/expenses/new'], {
        state: {
          description: this.expense.description,
          amount: this.expense.amount,
          category: this.expense.category,
          date: new Date(this.expense.date)
        }
      });
    }
  }
}
