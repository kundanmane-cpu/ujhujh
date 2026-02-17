
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Pastries' | 'Cakes' | 'Savory' | 'Coffee';
  image: string;
}

export interface Testimonial {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
