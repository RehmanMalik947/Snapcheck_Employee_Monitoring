import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:4000/snapcheck'; // For Android emulator, use 10.0.2.2 if backend is local

const getStoredToken = async (): Promise<string | null> => {
  try {
    const token = await AsyncStorage.getItem('token');
    if (!token || token === 'undefined' || token === 'null') return null;
    return token;
  } catch (error) {
    return null;
  }
};

async function apiCall<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = await getStoredToken();
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (response.status === 401) {
       // Optional: Handle logout
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
}

export const api = {
  // --- AUTH ---
  login: async (email: string, password: string) => {
    const data = await apiCall<{ token: string, employee: any }>('/employee/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (data.token) {
      await AsyncStorage.setItem('token', data.token);
      await AsyncStorage.setItem('role', data.employee.role);
      await AsyncStorage.setItem('id', String(data.employee.id));
      await AsyncStorage.setItem('email', data.employee.email);
    }
    return data;
  },

  logout: async () => {
    await AsyncStorage.multiRemove(['token', 'role', 'id', 'email']);
  },

  // --- PROJECT MANAGEMENT (V1/PM) ---
  pm: {
    listProjects: async (query = "") => {
      return apiCall<{ success: boolean; data: any[] }>(`/v1/pm/projects${query ? `?${query}` : ""}`);
    },

    getProject: async (projectId: number) => {
      return apiCall<{ success: boolean; data: any }>(`/v1/pm/projects/${projectId}`);
    },

    createProject: async (payload: { name: string; description?: string }) => {
      return apiCall<{ success: boolean; data: any }>("/v1/pm/projects", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },

    listTasks: async (query = "") => {
      return apiCall<{ success: boolean; data: any[] }>(`/v1/pm/tasks${query ? `?${query}` : ""}`);
    },

    createTask: async (payload: any) => {
      return apiCall<{ success: boolean; data: any }>("/v1/pm/tasks", {
        method: "POST",
        body: JSON.stringify(payload),
      });
    },

    updateTask: async (taskId: number, payload: any) => {
      return apiCall<{ success: boolean; data: any }>(`/v1/pm/tasks/${taskId}`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
    },
  },

  // --- GENERAL MODULES ---
  reports: {
     getSummary: async (query = "") => {
        return apiCall<{ success: boolean; data: any }>(`/v1/pm/reports/summary${query ? `?${query}` : ""}`);
     }
  }
};
