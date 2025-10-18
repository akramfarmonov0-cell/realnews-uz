const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private token: string | null = null;

  constructor() {
    // Load token from localStorage on init
    this.token = localStorage.getItem('auth_token');
  }

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('auth_token', token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem('auth_token');
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_URL}${endpoint}`;
    
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    // Add auth token if available
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle auth errors
    if (response.status === 401) {
      this.clearToken();
      window.location.href = '/login';
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async login(username: string, password: string) {
    const response = await this.request<{ token: string; user: any }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    
    this.setToken(response.token);
    return response;
  }

  async register(username: string, password: string) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  }

  async logout() {
    this.clearToken();
  }

  async getMe() {
    return this.request('/auth/me');
  }

  // Articles endpoints
  async getArticles() {
    return this.request('/articles');
  }

  async getArticle(id: string) {
    return this.request(`/articles/${id}`);
  }

  async getDrafts() {
    return this.request('/articles/drafts');
  }

  async updateArticle(id: string, data: any) {
    return this.request(`/articles/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async publishArticle(id: string) {
    return this.request(`/articles/${id}/publish`, {
      method: 'PATCH',
    });
  }

  async deleteArticle(id: string) {
    return this.request(`/articles/${id}`, {
      method: 'DELETE',
    });
  }

  // RSS endpoints
  async generateFromRSS(type: 'local' | 'foreign', feedUrl?: string) {
    return this.request(`/articles/generate/${type}-rss`, {
      method: 'POST',
      body: JSON.stringify({ feedUrl }),
    });
  }

  async autoGenerateRSS() {
    return this.request('/rss/auto-generate', {
      method: 'POST',
    });
  }

  // Trends endpoints
  async getTrends() {
    return this.request('/trends');
  }

  async fetchTrends() {
    return this.request('/trends/fetch', {
      method: 'POST',
    });
  }

  // System endpoints
  async getLogs() {
    return this.request('/logs');
  }

  async testTelegram() {
    return this.request('/telegram/test', {
      method: 'POST',
    });
  }
}

export const api = new ApiClient();
