
export enum Gender {
  MALE = 'male',
  FEMALE = 'female'
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  distance: string;
  gender: Gender;
  weight: string;
  image: string;
  images: string[];
  location: string;
  tags: string[];
  story: string;
  requirements: string[];
  category: 'cat' | 'dog' | 'rabbit' | 'all';
}

export interface User {
  name: string;
  avatar: string;
  creditScore: number;
  stats: {
    following: number;
    likes: number;
    adopting: number;
  };
}
