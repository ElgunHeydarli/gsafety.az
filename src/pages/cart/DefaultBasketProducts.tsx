import { RiDeleteBin6Line } from "react-icons/ri";
import { ProductInterface } from "../../api/types";

type Props = {
    basketProducts: ProductInterface[];
    productCount: { [key: number]: number };
    handleDecrement: (id: number) => void;
    handleIncrement: (id: number) => void;
    handleRemoveProductFromBasket: (id: number) => void;
}

const DefaultBasketProducts: React.FC<Props> = ({
    basketProducts, handleDecrement,
    handleIncrement, productCount,
    handleRemoveProductFromBasket,
}) => {
    return (
        <div className="grid-cart">
            {basketProducts?.map((data: ProductInterface) => (
                <div key={data?.id} className='cart-item'>
                    <div className="left-image-and-referance">
                        <div className="image">
                            <img src={data?.main_image} alt="" />
                        </div>
                        <div className="text">
                            <div className="item-text">
                                <h2>{data?.name}</h2>
                            </div>
                            {/* <div className="item-text">
                        <h2>{data?.designation}</h2>
                        <p>{data?.description}</p>
                    </div> */}
                            {/* <div className="item-text">
                        <h2>Size</h2>
                        <p>{data?.size}</p>
                    </div> */}
                        </div>
                    </div>
                    <div className="right-counter">
                        <div className="counter-item">
                            <button type='button' onClick={() => handleDecrement(data?.id)}>-</button>
                            <span className="count">{productCount[data?.id] || 1}</span>
                            <button type='button' onClick={() => handleIncrement(data?.id)}>+</button>
                        </div>
                        <div className="delete-icon" onClick={() => handleRemoveProductFromBasket(data?.id)}>
                            <RiDeleteBin6Line className='delete' />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default DefaultBasketProducts;