import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { useShop } from '../context/ShopContext.jsx'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { products, addToCart, formatCurrency } = useShop()
  const product = products.find((item) => item.id === Number(id))
  const [quantity, setQuantity] = useState(1)
  if (!product) return <main className="mx-auto max-w-[1320px] px-4 py-16"><h1>Product not found</h1></main>

  const addProduct = () => {
    for (let count = 0; count < quantity; count += 1) addToCart(product)
  }

  return (
    <main className="bg-white py-12">
      <div className="mx-auto w-full max-w-[1320px] px-4">
        <Link to="/products" className="mb-8 inline-block text-[13px] font-semibold text-[#FF624C]">Back to Products</Link>
        <div className="flex gap-12">
          <div className="h-[520px] w-[520px] overflow-hidden rounded-[16px] bg-[#F3F4F6]"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></div>
          <div className="w-[560px] pt-8">
            <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF624C]">{product.category}</p>
            <h1 className="mb-4 text-[38px] leading-[1.2] font-bold text-[#303030] font-['Montserrat']">{product.name}</h1>
            <p className="mb-6 text-[32px] font-bold text-[#303030]">{formatCurrency(product.price)}</p>
            <p className="mb-8 max-w-[520px] leading-7 text-[#6B7280]">A premium {product.category.toLowerCase()} solution featuring dependable performance, modern design, and everyday convenience.</p>
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[13px] font-semibold">Quantity</span>
              <div className="flex h-[44px] w-[132px] items-center justify-between rounded-[8px] border border-[#D1D5DB] px-2">
                <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="grid h-8 w-8 place-items-center"><Minus size={16} /></button>
                <span className="font-semibold">{quantity}</span>
                <button type="button" onClick={() => setQuantity((value) => value + 1)} className="grid h-8 w-8 place-items-center"><Plus size={16} /></button>
              </div>
            </div>
            <button type="button" onClick={addProduct} className="flex h-[50px] w-[220px] items-center justify-center gap-3 rounded-[8px] bg-[#FF624C] font-semibold text-white"><ShoppingCart size={18} />Add to Cart</button>
          </div>
        </div>
      </div>
    </main>
  )
}
