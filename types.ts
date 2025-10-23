export interface Product {
  id: string;
  img: {
    black: string;
    [key: string]: string;
  };
  title: string;
  price: number;
  company: string;
  country: string;
}

export interface Filters {
  country: string;
  img: Record<string, string>;
  price: number;
}

export interface PriceRange {
  label: string;
  min: number;
  max: number;
}

type PokeItem = {
  ability: { name: string; url: string; is_hidden: boolean };
};

export type Pokemon = {
  abilities: PokeItem[];
  cries: Record<string, string>;
  forms: PokeItem[];
};

export type DummyProduct = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
};
