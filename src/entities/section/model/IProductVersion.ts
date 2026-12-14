import type IProduct from "./IProduct"

export default interface IProductVersion{
  id: string,
  color?: string,
  titleAddon: string,
  price: number,
  stock: number,

  imageUrl?: string
  product?: IProduct
}