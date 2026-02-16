import { getProductDetails } from '@/api/productDetails';
import AddBtn from '@/app/_componants/AddBtn/AddBtn';
import WishlistBtn from '@/app/_componants/WishlistBtn/WishlistBtn';
import { getRelatedProducts } from '@/ProductCategoryAction/relatedProducts.action';
import { Product } from '@/types/product.type';
import SingleProduct from '@/app/_componants/singleProduct/SingleProduct';

export default async function ProductDetails({ params } : {params : Promise<{id : string}>} ) {

    const {id} = await params
 const data = await getProductDetails(id)

if(!data) return <h1>no product details here</h1>
const res = await getRelatedProducts( data.category._id)
console.log(res.data);

    
  return <>
  
  <div className="container flex w-[80%] mx-auto my-6">
    <div className="w-1/4">
        <div className='p-2 relative'>
        <img src={data.imageCover} className='w-full' alt="" />
        <div className='absolute top-2 right-2'>
          <WishlistBtn id={data.id} />
        </div>
        </div>
    
    
    </div>
    <div className="w-3/4">

    <div className='p-2' >
        <h2 className='text-2xl font-bold'>{data.title}</h2>
        <p className='text-gray-400'>{data.description}</p>
        <h3 className='text-2xl text-emerald-400 my-3'>{data.category.name}</h3>
          <div className='flex justify-between w-full my-2 '>
      <span className='font-bold'>{data.price}EGP</span>
      <span><i className='fa fa-star text-yellow-400'></i>{data.ratingsAverage}</span>
     </div>
  <AddBtn id={data.id}/>
    </div>
    
    </div>
  </div>


  <div className="container w-[80%] mx-auto mt-12">
      <h2 className='my-7 font-semibold text-2xl text-emerald-500 bg-amber-100 flex justify-center'>Related Products</h2>
      <div className="flex flex-wrap">
          {res?.data?.map((prod : Product) =>{
      return <SingleProduct key={prod.id} product = {prod}/>
  
  
    })}
      </div>
  </div>
  
  
  </>
}
