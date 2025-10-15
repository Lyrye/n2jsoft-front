import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExpenseService } from '../../services/expense.service';

interface ExpenseStatistics {
  totalExpenses: number;
  totalAmount: number;
  averageAmount: number;
  categoryStats: CategoryStat[];
  monthlyStats: MonthlyStat[];
}

interface CategoryStat {
  name: string;
  count: number;
  total: number;
  percentage: number;
}

interface MonthlyStat {
  month: string;
  count: number;
  total: number;
}

@Component({
  selector: 'app-expense-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './expense-dashboard.component.html',
  styleUrls: ['./expense-dashboard.component.css']
})
export class ExpenseDashboardComponent implements OnInit {
  statistics: ExpenseStatistics | null = null;
  loading = true;
  error = '';

  constructor(private expenseService: ExpenseService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.loading = true;
    this.error = '';

    this.expenseService.getExpenseStatistics().subscribe({
      next: (stats) => {
        this.statistics = stats;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Failed to load statistics';
        this.loading = false;
        console.error(err);
      }
    });
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }

  formatPercentage(value: number): string {
    return `${value.toFixed(1)}%`;
  }

  getTopCategories(limit: number = 5): CategoryStat[] {
    if (!this.statistics) return [];
    return this.statistics.categoryStats
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  getRecentMonths(limit: number = 6): MonthlyStat[] {
    if (!this.statistics) return [];
    return this.statistics.monthlyStats
      .sort((a, b) => b.month.localeCompare(a.month))
      .slice(0, limit);
  }

  getCategoryColor(index: number): string {
    const colors = [
      'bg-blue-500',
      'bg-green-500',
      'bg-yellow-500',
      'bg-red-500',
      'bg-purple-500',
      'bg-indigo-500',
      'bg-pink-500',
      'bg-gray-500'
    ];
    return colors[index % colors.length];
  }
}
