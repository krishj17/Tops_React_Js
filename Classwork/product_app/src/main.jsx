import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import { products } from './components/products'
import Catalog from './components/catalog'
import Form from './components/Form'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <div style={{minHeight: "400px"}}>
            <Form />
        </div>
        <div className='container border'>
            <h3 className='text-center'>Products</h3>
            <div className="row gap-4 d-flex">
                    {
                        products.map((product,i)=>(
                            <Catalog key={i} product={product} />
                        ))
                    }
            </div>
        </div>
    </StrictMode>,
)
