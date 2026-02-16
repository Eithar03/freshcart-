    export async function getAllProducts(){
        const res = await fetch("https://ecommerce.routemisr.com/api/v1/products")
        // , {
        //     // method :"GET",
        //     // headers :  {},
        //     // // cache :"no-store" 
        //     // next:{revalidate : 60}
        // })
        
    const data = await res.json()

    return data 

    }

