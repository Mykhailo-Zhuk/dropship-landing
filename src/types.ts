export interface ProductColor {
  id: 'graphite' | 'sand' | 'olive' | 'black'
  label: string
  hex: string
  image: string
  srcSet: string
  width: number
  height: number
  alt: string
}

export interface Product {
  id: string
  name: string
  tagline: string
  description: string
  price: number
  oldPrice?: number
  sizes: string[]
  colors: ProductColor[]
  material: string
  deliveryTime: string
}

export interface SpecRow {
  label: string
  value: string
  detail?: string
}

export interface FaqItem {
  id: number
  question: string
  answer: string
}

export interface OrderData {
  name: string
  phone: string
  size: string
  color: string
  city: string
  postOffice: string
  paymentMethod: 'card' | 'cod'
  quantity: number
}
