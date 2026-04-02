export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    city: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
  };
}

export interface UserStore {
  users: User[];
  archivedUsers: User[];
  setUsers: (users: User[]) => void;
  archiveUser: (id: number) => void;
  unarchiveUser: (id: number) => void;
  hideUser: (id: number) => void;
  updateUser: (user: User) => void;
}