export type User = {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  dob?: string;
};

export type UserInput = Omit<User, "id">;
