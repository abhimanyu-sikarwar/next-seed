// Event Management API Client
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3030';
const API_BASE_URL = `${BASE_URL}/api`;

export interface Event {
  _id: string;
  userId: string;
  brideName: string;
  groomName: string;
  weddingDate: string;
  primaryVenue: string;
  primaryVenueAddress: string;
  city: string;
  state: string;
  country: string;
  totalGuestCount: number;
  budget?: number;
  theme?: string;
  status: 'planning' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
}

export interface CreateEventData {
  brideName: string;
  groomName: string;
  weddingDate: string;
  primaryVenue: string;
  primaryVenueAddress: string;
  city: string;
  state: string;
  country: string;
  totalGuestCount: number;
  budget?: number;
  theme?: string;
}

export interface UpdateEventData extends Partial<CreateEventData> {
  status?: 'planning' | 'confirmed' | 'completed' | 'cancelled';
}

export interface EventStats {
  eventId: string;
  eventName: string;
  weddingDate: string;
  daysUntilWedding: number;
  createdAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  count?: number;
}

class EventsAPI {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_BASE_URL;
  }

  private getAuthHeaders(): HeadersInit {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
    };

    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async getAllEvents(): Promise<ApiResponse<Event[]>> {
    try {
      const response = await fetch(`${this.baseUrl}/events`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error fetching events:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch events',
      };
    }
  }

  async getEventById(id: string): Promise<ApiResponse<Event>> {
    try {
      const response = await fetch(`${this.baseUrl}/events/${id}`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error fetching event:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch event',
      };
    }
  }

  async createEvent(data: CreateEventData): Promise<ApiResponse<Event>> {
    try {
      const response = await fetch(`${this.baseUrl}/events`, {
        method: 'POST',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error creating event:', error);
      return {
        success: false,
        error: error.message || 'Failed to create event',
      };
    }
  }

  async updateEvent(id: string, data: UpdateEventData): Promise<ApiResponse<Event>> {
    try {
      const response = await fetch(`${this.baseUrl}/events/${id}`, {
        method: 'PUT',
        headers: this.getAuthHeaders(),
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error updating event:', error);
      return {
        success: false,
        error: error.message || 'Failed to update event',
      };
    }
  }

  async deleteEvent(id: string): Promise<ApiResponse<void>> {
    try {
      const response = await fetch(`${this.baseUrl}/events/${id}`, {
        method: 'DELETE',
        headers: this.getAuthHeaders(),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error deleting event:', error);
      return {
        success: false,
        error: error.message || 'Failed to delete event',
      };
    }
  }

  async getEventStats(id: string): Promise<ApiResponse<EventStats>> {
    try {
      const response = await fetch(`${this.baseUrl}/events/${id}/stats`, {
        method: 'GET',
        headers: this.getAuthHeaders(),
        cache: 'no-store',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error: any) {
      console.error('Error fetching event stats:', error);
      return {
        success: false,
        error: error.message || 'Failed to fetch event stats',
      };
    }
  }
}

export const eventsAPI = new EventsAPI();
