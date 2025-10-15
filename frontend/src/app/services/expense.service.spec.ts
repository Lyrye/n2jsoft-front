import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ExpenseService } from './expense.service';
import { Expense, CreateExpenseRequest, PagedResponse } from '../models/expense.model';

describe('ExpenseService', () => {
  let service: ExpenseService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ExpenseService]
    });
    service = TestBed.inject(ExpenseService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getExpenses', () => {
    it('should return expenses with pagination', () => {
      const mockResponse: PagedResponse<Expense> = {
        items: [
          {
            id: '1',
            description: 'Test Expense',
            amount: 100.50,
            category: 'Test',
            date: '2024-01-01T00:00:00Z',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
          }
        ],
        page: 1,
        pageSize: 10,
        totalCount: 1,
        totalPages: 1
      };

      service.getExpenses(1, 10).subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('/api/expenses?page=1&pageSize=10');
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should use default pagination parameters', () => {
      const mockResponse: PagedResponse<Expense> = {
        items: [],
        page: 1,
        pageSize: 10,
        totalCount: 0,
        totalPages: 0
      };

      service.getExpenses().subscribe(response => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('/api/expenses?page=1&pageSize=10');
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });
  });

  describe('getExpense', () => {
    it('should return a single expense', () => {
      const mockExpense: Expense = {
        id: '1',
        description: 'Test Expense',
        amount: 100.50,
        category: 'Test',
        date: '2024-01-01T00:00:00Z',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      };

      service.getExpense('1').subscribe(expense => {
        expect(expense).toEqual(mockExpense);
      });

      const req = httpMock.expectOne('/api/expenses/1');
      expect(req.request.method).toBe('GET');
      req.flush(mockExpense);
    });
  });

  describe('createExpense', () => {
    it('should create a new expense', () => {
      const createRequest: CreateExpenseRequest = {
        description: 'New Expense',
        amount: 50.00,
        category: 'Test'
      };

      const mockResponse: Expense = {
        id: '1',
        description: 'New Expense',
        amount: 50.00,
        category: 'Test',
        date: '2024-01-01T00:00:00Z',
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z'
      };

      service.createExpense(createRequest).subscribe(expense => {
        expect(expense).toEqual(mockResponse);
      });

      const req = httpMock.expectOne('/api/expenses');
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(createRequest);
      req.flush(mockResponse);
    });
  });

  describe('getExpenseStatistics', () => {
    it('should return calculated statistics', () => {
      const mockResponse: PagedResponse<Expense> = {
        items: [
          {
            id: '1',
            description: 'Expense 1',
            amount: 100,
            category: 'Food',
            date: '2024-01-01T00:00:00Z',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
          },
          {
            id: '2',
            description: 'Expense 2',
            amount: 200,
            category: 'Transport',
            date: '2024-01-02T00:00:00Z',
            createdAt: '2024-01-02T00:00:00Z',
            updatedAt: '2024-01-02T00:00:00Z'
          }
        ],
        page: 1,
        pageSize: 100,
        totalCount: 2,
        totalPages: 1
      };

      service.getExpenseStatistics().subscribe(stats => {
        expect(stats.totalExpenses).toBe(2);
        expect(stats.totalAmount).toBe(300);
        expect(stats.averageAmount).toBe(150);
        expect(stats.categoryStats.length).toBe(2);
      });

      const req = httpMock.expectOne('/api/expenses?page=1&pageSize=100');
      req.flush(mockResponse);
    });
  });
});
