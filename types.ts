export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    image: string;
    description?: string;
    weight?: string;
    certified?: boolean;
    rating?: number;
    reviews?: number;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    rewards: number;
    lastOrder?: string;
}

export interface CartItem extends Product {
    quantity: number;
}

export type PageName = 
    | 'Home' 
    | 'Categories' 
    | 'PLP' 
    | 'PDP' 
    | 'Search' 
    | 'Deals' 
    | 'Login' 
    | 'Dashboard' 
    | 'OrderHistory' 
    | 'ProfileEdit' 
    | 'Cart' 
    | 'CheckoutShipping' 
    | 'CheckoutPayment' 
    | 'OrderConfirmation' 
    | 'Sustainability';

export interface RouteParams {
    category?: string;
    productId?: number;
    query?: string;
}