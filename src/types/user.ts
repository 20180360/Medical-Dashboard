
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;

}

export type Props = {
  patientName: string;
  setPatientName: React.Dispatch<
    React.SetStateAction<string>
  >;
 
  gender: string;
  setGender: React.Dispatch<
    React.SetStateAction<string>
  >;

  mobile: string;
  setMobile: React.Dispatch<
    React.SetStateAction<string>
  >;

  ageFrom: string;
  setAgeFrom: React.Dispatch<
    React.SetStateAction<string>
  >;

  ageTo: string;
  setAgeTo: React.Dispatch<
    React.SetStateAction<string>
  >;

  onReset: () => void;

  setCurrentPage: React.Dispatch<
    React.SetStateAction<number>
  >;
};

export type Stats = {
  totalUsers: number;
  filteredUsers: number;
  currentPage: number;
};

export type Table = {
  users: User[];
  onView: (user: User) => void;
  onDownload: (user: User) => void;
};

export type Filter = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  gender: string;
  setGender: React.Dispatch<React.SetStateAction<string>>;
  mobile: string;
  setMobile: React.Dispatch<React.SetStateAction<string>>;
  ageFrom: string;
  setAgeFrom: React.Dispatch<React.SetStateAction<string>>;
  ageTo: string;
  setAgeTo: React.Dispatch<React.SetStateAction<string>>;
  resetFilters: () => void;
};

export type Card = {
  users: number;
  filtered: number;
  page: number;
};

export type Modal = {
  user: User;
  onClose: () => void;
};