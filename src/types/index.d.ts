// User Related Types
declare type CreateUserParams = {
  clerkId: string | null;
  emailAddress: string | null;
  firstName: string | null;
  lastName: string | null;
  username: string | null;
  photoProfile: string | null;
};

declare type UpdateUserParams = {
  firstName: string;
  lastName: string;
  username: string;
  photoProfile: string;
};
