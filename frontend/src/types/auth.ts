export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    access_token: string;
  };
}