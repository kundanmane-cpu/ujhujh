
import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 's1',
    name: 'Turkey Pesto Panini',
    description: 'Oven-roasted turkey, fresh mozzarella, tomato, and house-made basil pesto on artisanal sourdough.',
    price: '$12.50',
    category: 'Savory',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 's2',
    name: 'Prosciutto & Fig Panini',
    description: 'Thinly sliced prosciutto, goat cheese, fig jam, and arugula pressed to perfection.',
    price: '$13.75',
    category: 'Savory',
    image: 'https://images.unsplash.com/photo-1550507992-eb63ffee0847?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'w1',
    name: 'The Nutella Dream Crepe',
    description: 'Warm, delicate crepe filled with Nutella, fresh strawberries, and whipped cream, dusted with powdered sugar.',
    price: '$9.50',
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'w2',
    name: 'Belgian Liege Waffle',
    description: 'Authentic pearl sugar waffle topped with caramelized bananas and a drizzle of Belgian chocolate.',
    price: '$10.25',
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1586985289906-4069f3997501?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'c1',
    name: 'Arte Signature Red Velvet',
    description: 'Moist cocoa-infused cake with layers of silky cream cheese frosting and white chocolate shavings.',
    price: '$8.50',
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1586788680434-30d324b2d46f?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'c2',
    name: 'Lemon Raspberry Tier',
    description: 'Zesty lemon sponge with fresh raspberry coulis and light lemon buttercream.',
    price: '$8.25',
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1519340333755-507212522381?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'b1',
    name: 'Rose Gold Latte',
    description: 'House espresso with beet powder, rose water, and honey, topped with edible gold leaf.',
    price: '$6.50',
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1570968015849-0497e063877a?auto=format&fit=crop&q=80&w=1200'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    author: 'Julia V.',
    rating: 5,
    text: "The Turkey Pesto Panini is easily the best in Florence. Follow it up with a Nutella crepe and you're in heaven.",
    date: '1 week ago'
  },
  {
    id: 't2',
    author: 'Mark T.',
    rating: 5,
    text: "Amiel Arte is Florence's best kept secret. Their custom cakes are literal works of art. Highly recommend the Red Velvet.",
    date: '3 weeks ago'
  },
  {
    id: 't3',
    author: 'Samantha L.',
    rating: 5,
    text: "Beautiful shop with a Parisian vibe. The coffee is exceptional and the waffles are perfectly crispy on the outside.",
    date: '1 month ago'
  }
];

export const BUSINESS_INFO = {
  name: 'Amiel Arte Bakery',
  address: '7103 Dixie Hwy, Florence, KY 41042',
  phone: '+1 (859) 534-0540',
  hours: {
    weekdays: '7:00 AM - 7:00 PM',
    weekends: '8:00 AM - 6:00 PM'
  },
  rating: 4.6,
  reviewCount: 178
};

export const GALLERY_IMAGES = [
  'https://images.unsplash.com/photo-1549440394-2195858d33a0?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1586985289906-4069f3997501?auto=format&fit=crop&q=80&w=1200',
  'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?auto=format&fit=crop&q=80&w=1200'
];
