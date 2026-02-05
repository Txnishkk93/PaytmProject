const API_BASE_URL = 'http://localhost:3000';

export interface User {
  id: number;
  username: string;
  balance: number;
}

export interface Transaction {
  userId: number;
  type: 'debit' | 'credit';
  amount: number;
  from?: number | 'bank';
  to?: number;
  date: string;
}

export interface AuthResponse {
  message: string;
  token?: string;
}

export interface BalanceResponse {
  balance: number;
}

class ApiService {
  private getAuthHeader(): HeadersInit {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async signup(username: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/v1/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Signup failed');
    }
    return data;
  }

  async signin(username: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/api/v1/signin`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Signin failed');
    }
    return data;
  }

  async getProfile(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/api/v1/user/profile`, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch profile');
    }
    return data;
  }

  async getBalance(): Promise<BalanceResponse> {
    const response = await fetch(`${API_BASE_URL}/api/v1/balance`, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch balance');
    }
    return data;
  }

  async transfer(toUserId: number, amount: number): Promise<{ message: string }> {
    const response = await fetch(`${API_BASE_URL}/api/v1/transfer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ toUserId, amount }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Transfer failed');
    }
    return data;
  }

  async getTransactions(): Promise<Transaction[]> {
    const response = await fetch(`${API_BASE_URL}/api/v1/transactions`, {
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch transactions');
    }
    return data;
  }
}

export const api = new ApiService();
