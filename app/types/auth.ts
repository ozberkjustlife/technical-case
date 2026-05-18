export interface AuthUser {
  email: string;
  password: string;
}

export interface loggedInUser {
  email: string;
  firstName: string;
  surName: string;
}

export interface loginResponse {
  success: boolean;
  token: string;
  user: loggedInUser;
}
