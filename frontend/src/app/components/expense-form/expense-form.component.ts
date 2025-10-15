import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';
import { CreateExpenseRequest } from '../../models/expense.model';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './expense-form.component.html',
  styleUrls: ['./expense-form.component.css']
})
export class ExpenseFormComponent implements OnInit {
  expenseForm!: FormGroup;
  loading = false;
  error = '';
  submitted = false;

  categories = [
    'Office Supplies',
    'Travel',
    'Meals',
    'Entertainment',
    'Transportation',
    'Accommodation',
    'Software',
    'Hardware',
    'Marketing',
    'Other'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private expenseService: ExpenseService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras?.state as {
      description?: string,
      amount?: number,
      category?: string,
      date?: Date
    } || window.history.state;

    const description = state?.description || '';
    const amount = state?.amount || '';
    const category = state?.category || '';
    const date = state?.date ? this.formatDateForInput(new Date(state.date)) : this.formatDateForInput(new Date());

    this.expenseForm = this.fb.group({
      description: [description, [Validators.required, Validators.minLength(5), Validators.maxLength(500)]],
      amount: [amount, [Validators.required, Validators.min(0.01)]],
      category: [category, Validators.required],
      date: [date, Validators.required]
    });
  }

  onSubmit(): void {
    this.submitted = true;
    this.error = '';

    if (this.expenseForm.invalid) {
      return;
    }

    this.loading = true;

    const formValue = this.expenseForm.value;

    const expenseRequest: CreateExpenseRequest = {
      description: formValue.description,
      amount: parseFloat(formValue.amount),
      category: formValue.category,
    };

    this.expenseService.createExpense(expenseRequest).subscribe({
      next: () => {
        this.router.navigate(['/expenses']);
      },
      error: (err) => {
        this.error = err.message || 'Failed to create expense';
        this.loading = false;
        console.error(err);
      }
    });
  }

  private formatDateForInput(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  get description() {
    return this.expenseForm.get('description');
  }

  get amount() {
    return this.expenseForm.get('amount');
  }

  get category() {
    return this.expenseForm.get('category');
  }

  get date() {
    return this.expenseForm.get('date');
  }
}
