export interface Book {
  isbn: string;
  title: string;
  subTitle: string;
  author: string;
  publish_date: string;
  publisher: string;
  pages: number;
  description: string;
  website: string;
}

export interface BooksResponse {
  books: Book[];
}

export interface ApiError {
  code: string;
  message: string;
}

export interface CreatedUser {
  userID: string;
  username: string;
  books: Book[];
}

export interface TokenResponse {
  token: string | null;
  expires: string | null;
  status: 'Success' | 'Failed';
  result: string;
}

export interface Credentials {
  userName: string;
  password: string;
}

export interface UserDetails {
  userId: string;
  username: string;
  books: Book[];
}

export interface AddBooksResponse {
  books: { isbn: string }[];
}
