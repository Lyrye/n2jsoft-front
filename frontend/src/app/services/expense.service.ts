import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import {
  Expense,
  CreateExpenseRequest,
  PagedResponse,
  ValidationErrorResponse
} from '../models/expense.model';

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  private readonly apiUrl = '/api/expenses';

  constructor(private http: HttpClient) {}

  getExpenses(page: number = 1, pageSize: number = 10): Observable<PagedResponse<Expense>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    return this.http.get<PagedResponse<Expense>>(this.apiUrl, { params })
      .pipe(
        catchError(this.handleError)
      );
  }

  getExpense(id: string): Observable<Expense> {
    return this.http.get<Expense>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  createExpense(expense: CreateExpenseRequest): Observable<Expense> {
    return this.http.post<Expense>(this.apiUrl, expense)
      .pipe(
        catchError(this.handleError)
      );
  }

  getExpenseStatistics(): Observable<any> {
    return this.getExpenses(1, 100).pipe(
      map(response => {
        const expenses = response.items;
        const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        const categoryStats = this.calculateCategoryStats(expenses);
        const monthlyStats = this.calculateMonthlyStats(expenses);

        return {
          totalExpenses: expenses.length,
          totalAmount,
          averageAmount: expenses.length > 0 ? totalAmount / expenses.length : 0,
          categoryStats,
          monthlyStats
        };
      }),
      catchError(this.handleError)
    );
  }

  private calculateCategoryStats(expenses: Expense[]): any[] {
    const categoryMap = new Map<string, { count: number; total: number }>();

    expenses.forEach(expense => {
      const categoryName = expense.category;
      const existing = categoryMap.get(categoryName) || { count: 0, total: 0 };
      categoryMap.set(categoryName, {
        count: existing.count + 1,
        total: existing.total + expense.amount
      });
    });

    return Array.from(categoryMap.entries()).map(([name, stats]) => ({
      name,
      count: stats.count,
      total: stats.total,
      percentage: expenses.length > 0 ? (stats.count / expenses.length) * 100 : 0
    }));
  }

  private calculateMonthlyStats(expenses: Expense[]): any[] {
    const monthlyMap = new Map<string, { count: number; total: number }>();

    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
      const existing = monthlyMap.get(monthKey) || { count: 0, total: 0 };
      monthlyMap.set(monthKey, {
        count: existing.count + 1,
        total: existing.total + expense.amount
      });
    });

    return Array.from(monthlyMap.entries())
      .map(([month, stats]) => ({ month, ...stats }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'An unexpected error occurred';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      if (error.error && error.error.error) {
        errorMessage = error.error.error;
      } else if (error.status === 404) {
        errorMessage = 'Resource not found';
      } else if (error.status === 400) {
        errorMessage = 'Bad request - please check your input';
      } else if (error.status === 500) {
        errorMessage = 'Internal server error - please try again later';
      }
    }

    console.error('Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
