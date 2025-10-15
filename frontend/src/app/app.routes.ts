import { Routes } from '@angular/router';
import { ExpenseListComponent } from './components/expense-list/expense-list.component';
import { ExpenseDetailComponent } from './components/expense-detail/expense-detail.component';
import { ExpenseFormComponent } from './components/expense-form/expense-form.component';
import { ExpenseDashboardComponent } from './components/expense-dashboard/expense-dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: ExpenseDashboardComponent },
  { path: 'expenses', component: ExpenseListComponent },
  { path: 'expenses/new', component: ExpenseFormComponent },
  { path: 'expenses/:id', component: ExpenseDetailComponent },
  { path: '**', redirectTo: 'dashboard' }
];
