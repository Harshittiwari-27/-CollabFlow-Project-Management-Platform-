// Client API Helper for CollabFlow

const API_BASE = "/api";

interface RequestOptions extends RequestInit {
  body?: any;
}

// Global token state for in-memory / localStorage fallback (crucial for iframe preview)
let clientToken = localStorage.getItem("collabflow_token") || "";

export const setClientToken = (token: string) => {
  clientToken = token;
  if (token) {
    localStorage.setItem("collabflow_token", token);
  } else {
    localStorage.removeItem("collabflow_token");
  }
};

export const getClientToken = () => {
  return clientToken;
};

async function apiRequest<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const headers = new Headers(options.headers || {});

  // Add Content-Type if we have a body
  if (options.body && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
    options.body = JSON.stringify(options.body);
  }

  // Inject standard bearer token header
  if (clientToken) {
    headers.set("Authorization", `Bearer ${clientToken}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errMsg = "An error occurred";
    try {
      const data = await response.json();
      errMsg = data.error || errMsg;
    } catch (e) {
      errMsg = response.statusText || errMsg;
    }
    throw new Error(errMsg);
  }

  // Handle No Content response
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

export const api = {
  get: <T>(endpoint: string, options?: RequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: "GET" }),
    
  post: <T>(endpoint: string, body?: any, options?: RequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: "POST", body }),
    
  put: <T>(endpoint: string, body?: any, options?: RequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: "PUT", body }),
    
  delete: <T>(endpoint: string, options?: RequestOptions) => 
    apiRequest<T>(endpoint, { ...options, method: "DELETE" }),
};
