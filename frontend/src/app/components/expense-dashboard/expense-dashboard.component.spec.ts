import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ExpenseDashboardComponent } from './expense-dashboard.component';
import { ExpenseService } from '../../services/expense.service';

describe('ExpenseDashboardComponent', () => {
  let component: ExpenseDashboardComponent;
  let fixture: ComponentFixture<ExpenseDashboardComponent>;
  let mockExpenseService: jasmine.SpyObj<ExpenseService>;

  const mockStatistics = {
    totalExpenses: 5,
    totalAmount: 500,
    averageAmount: 100,
    categoryStats: [
      { name: 'Food', count: 2, total: 200, percentage: 40 },
      { name: 'Transport', count: 2, total: 150, percentage: 30 },
      { name: 'Entertainment', count: 1, total: 150, percentage: 30 }
    ],
    monthlyStats: [
      { month: '2024-01', count: 3, total: 300 },
      { month: '2024-02', count: 2, total: 200 }
    ]
  };

  beforeEach(async () => {
    const expenseServiceSpy = jasmine.createSpyObj('ExpenseService', ['getExpenseStatistics']);

    await TestBed.configureTestingModule({
      imports: [ExpenseDashboardComponent],
      providers: [
        { provide: ExpenseService, useValue: expenseServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseDashboardComponent);
    component = fixture.componentInstance;
    mockExpenseService = TestBed.inject(ExpenseService) as jasmine.SpyObj<ExpenseService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load statistics on init', () => {
    // Arrange
    mockExpenseService.getExpenseStatistics.and.returnValue(of(mockStatistics));

    // Act
    component.ngOnInit();

    // Assert
    expect(mockExpenseService.getExpenseStatistics).toHaveBeenCalled();
    expect(component.statistics).toEqual(mockStatistics);
    expect(component.loading).toBeFalse();
    expect(component.error).toBe('');
  });

  it('should handle error when loading statistics fails', () => {
    // Arrange
    const errorMessage = 'Failed to load statistics';
    mockExpenseService.getExpenseStatistics.and.returnValue(throwError(() => new Error(errorMessage)));

    // Act
    component.ngOnInit();

    // Assert
    expect(component.statistics).toBeNull();
    expect(component.loading).toBeFalse();
    expect(component.error).toBe(errorMessage);
  });

  it('should format currency correctly', () => {
    // Act
    const result = component.formatCurrency(123.45);

    // Assert
    expect(result).toBe('$123.45');
  });

  it('should format percentage correctly', () => {
    // Act
    const result = component.formatPercentage(25.678);

    // Assert
    expect(result).toBe('25.7%');
  });

  it('should get top categories with limit', () => {
    // Arrange
    component.statistics = mockStatistics;

    // Act
    const topCategories = component.getTopCategories(2);

    // Assert
    expect(topCategories).toHaveLength(2);
    expect(topCategories[0].name).toBe('Food'); // Highest total
    expect(topCategories[1].name).toBe('Transport'); // Second highest
  });

  it('should get recent months with limit', () => {
    // Arrange
    component.statistics = mockStatistics;

    // Act
    const recentMonths = component.getRecentMonths(1);

    // Assert
    expect(recentMonths).toHaveLength(1);
    expect(recentMonths[0].month).toBe('2024-02'); // Most recent
  });

  it('should return empty array when no statistics available', () => {
    // Arrange
    component.statistics = null;

    // Act
    const topCategories = component.getTopCategories(5);
    const recentMonths = component.getRecentMonths(5);

    // Assert
    expect(topCategories).toEqual([]);
    expect(recentMonths).toEqual([]);
  });

  it('should get category color by index', () => {
    // Act & Assert
    expect(component.getCategoryColor(0)).toBe('bg-blue-500');
    expect(component.getCategoryColor(1)).toBe('bg-green-500');
    expect(component.getCategoryColor(2)).toBe('bg-yellow-500');
    expect(component.getCategoryColor(7)).toBe('bg-gray-500');
    expect(component.getCategoryColor(8)).toBe('bg-blue-500'); // Cycles back
  });

  it('should reload statistics when loadStatistics is called', () => {
    // Arrange
    mockExpenseService.getExpenseStatistics.and.returnValue(of(mockStatistics));
    component.statistics = null;
    component.error = 'Previous error';

    // Act
    component.loadStatistics();

    // Assert
    expect(mockExpenseService.getExpenseStatistics).toHaveBeenCalled();
    expect(component.statistics).toEqual(mockStatistics);
    expect(component.loading).toBeFalse();
    expect(component.error).toBe('');
  });
});
