export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginRegisterResponse {
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
  };
  token: string;
}
