import React, { ChangeEvent, FormEvent, SetStateAction } from 'react'
import { MainBasketInterface } from '../../api/types'
import { Loader } from '../../ui/Loader';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { IoCloseCircleOutline } from 'react-icons/io5';
import axios from 'axios';
import { baseurl } from '../../api/customRequest';
import { toast } from 'react-toastify';
import { useTranslates } from '../../hooks/useTranslations';
import { useRecoilValue } from 'recoil';
import { SelectedCheckbox } from '../../ui/CorporateRetail';

type Props = {
    ServerCardData: MainBasketInterface[],
    productCount: { [key: number]: number };
    handleDecrement: (id: number) => void;
    handleIncrement: (id: number) => void;
    removeProduct: (id: number, quantity: number, color_id: number, size_id: number) => void;
    loading: boolean;
    setOpenCheckout: React.Dispatch<SetStateAction<boolean>>;
    openCheckout: boolean;
    modalRef: any;
}

const RenderRealBasketProducts: React.FC<Props> = ({
    ServerCardData, productCount,
    handleDecrement, handleIncrement,
    removeProduct, loading, modalRef,
    openCheckout, setOpenCheckout
}) => {

    const { translations } = useTranslates();

    // selected retail or corporate 
    const selected = useRecoilValue(SelectedCheckbox);

    const [firstname, setFirstname] = React.useState<string>("");
    const [lastname, setLastname] = React.useState<string>("");
    const [email, setEmail] = React.useState<string>("");
    const [phone, setPhone] = React.useState<string>("");
    const [comment, setComment] = React.useState<string>("");
    const [companyName, setCompanyName] = React.useState<string>(""); // only corporate

    const [loadingorder, setLoadingOrder] = React.useState<boolean>(false);
    const sendOrder = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoadingOrder(true);
        try {
            const data = {
                first_name: firstname,
                last_name: lastname,
                email: email,
                phone: phone,
                comment: comment,
                cart_items: ServerCardData?.map((cart: MainBasketInterface) => ({
                    product_id: cart?.product?.id,
                    quantity: productCount[cart?.id] || cart?.quantity || 1,
                    color_id: cart?.color?.id,
                    size_id: cart?.size?.id,
                    price: cart?.product?.discount_price || cart?.product?.original_price,
                })),
            }

            const dataCorporate = {
                first_name: firstname,
                last_name: lastname,
                email: email,
                phone: phone,
                comment: comment,
                company_name: companyName,
                cart_items: ServerCardData?.map((cart: MainBasketInterface) => ({
                    product_id: cart?.product?.id,
                    quantity: productCount[cart?.id] || cart?.quantity || 1,
                    color_id: cart?.color?.id,
                    size_id: cart?.size?.id,
                    price: cart?.product?.discount_price || cart?.product?.original_price,
                })),
            }

            if (selected !== "corporate" && selected !== "retail") {
                toast.error("Zəhmət olmasa 'corporate' və ya 'retail' seçim edin.");
                setLoadingOrder(false);
                return;
            }

            const endpointWithCondition = selected === "corporate" ? "orders/corporate" : "orders/retail";
            const payloadWithCondition = selected === "corporate" ? dataCorporate : data;

            const res = await axios.post(`${baseurl}${endpointWithCondition}`, payloadWithCondition, {
                headers: { "Authorization": `Bearer ${localStorage.getItem("tkn_gsv")}` }
            });

            if (res.data) {
                toast.success(translations['order_success']);
                setOpenCheckout(false);
                setFirstname("");
                setLastname("");
                setEmail("");
                setPhone("");
                setComment("");
            } else {
                console.log(res.status)
            }
        } catch (error) {
            toast.error(translations['problem_oldu']);
            console.log(error);
        } finally {
            setLoadingOrder(false);
        }
    }

    return (
        <div className="cart">
            <h1>Cart</h1>
            <div className="grid-cart">
                {ServerCardData?.map((data: MainBasketInterface) => (
                    <div key={data?.id} className='cart-item'>
                        <div className="left-image-and-referance">
                            <div className="image">
                                <img src={data?.product?.main_image} alt="" />
                            </div>
                            <div className="text">
                                <div className="item-text">
                                    <h2>{data?.product?.name}</h2>
                                </div>
                            </div>
                        </div>
                        <div className="right-counter">
                            <div className="counter-item">
                                <button type='button' onClick={() => handleDecrement(data?.id)}>-</button>
                                <span className="count">{productCount[data?.id] || 1}</span>
                                <button type='button' onClick={() => handleIncrement(data?.id)}>+</button>
                            </div>
                            <div className="delete-icon" onClick={() => removeProduct(data?.product?.id, data?.quantity, data?.color?.id, data?.size?.id)}>
                                {loading ? <Loader css={{ width: "20px", height: "20px", overflow: "hidden" }} /> : <RiDeleteBin6Line className='delete' />}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="add-to-cart-button">
                <button type='button' onClick={() => setOpenCheckout(true)}>{translations['sifaris_et']}</button>
            </div>
            {/* SEND ORDER */}
            <div className={`checkout-modal-overlay ${openCheckout ? 'active' : ''}`}>
                <div ref={modalRef} className={`checkout-modal ${openCheckout ? 'active' : ''}`}>
                    <form onSubmit={sendOrder} acceptCharset="UTF-8" className="checkout-form">
                        <h4>Checkout</h4>
                        <div className="form-content">
                            <div className="input-field-grid">
                                <div className="input-field">
                                    <label htmlFor="first_name">{translations['first_name']} *</label>
                                    <input
                                        type="text"
                                        id='first_name'
                                        name='first_name'
                                        value={firstname}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setFirstname(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="input-field">
                                    <label htmlFor="last_name">{translations['last_name']} *</label>
                                    <input type="text"
                                        name='last_name'
                                        id='last_name'
                                        value={lastname}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setLastname(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="email">{translations['email']} *</label>
                                    <input
                                        id='email'
                                        type="email"
                                        name='email'
                                        value={email}
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="phone">{translations['phone']} *</label>
                                    <input
                                        id='phone'
                                        type="tel"
                                        value={phone}
                                        name='phone'
                                        onChange={(e: ChangeEvent<HTMLInputElement>) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            {selected === "corporate" && (
                                <div style={{ display: selected === "corporate" ? "flex" : "none" }} className="input-field-flex">
                                    <div className="input-field">
                                        <label htmlFor="company_name">{translations['company_name']} *</label>
                                        <input
                                            id='company_name'
                                            type="text"
                                            value={companyName}
                                            name='company_name'
                                            onChange={(e: ChangeEvent<HTMLInputElement>) => setCompanyName(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            )}
                            <div className="input-field-flex">
                                <div className="input-field">
                                    <label htmlFor="comment">{translations['comment']} *</label>
                                    <textarea
                                        name="comment"
                                        id="comment"
                                        placeholder={translations['comment']}
                                        value={comment}
                                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setComment(e.target.value)}
                                    />
                                </div>
                            </div>
                            <button type='submit'>
                                {loadingorder ? (
                                    <Loader css={{ width: "20px", height: "20px", overflow: "hidden" }} />
                                ) : (
                                    translations['sifarisi_tesdiqle']
                                )}
                            </button>
                        </div>
                    </form>
                    <div className="in-your-cart">
                        <h5>{translations['movcud_mehsullariniz']}:</h5>
                        <div className="in-cart">
                            {ServerCardData?.map((inCartData: MainBasketInterface) => (
                                <div key={inCartData?.id} className='in-cart-item'>
                                    <div className="left-image">
                                        <img src={inCartData?.product?.main_image} alt="" />
                                    </div>
                                    <div className="info">
                                        <p>{inCartData?.product?.name}</p>
                                        <p style={{ textDecoration: "line-through" }}>{inCartData?.product?.original_price} AZN</p>
                                        <p style={{ color: "orange" }}>{inCartData?.product?.discount_price} AZN</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <IoCloseCircleOutline className='close-icon' onClick={() => setOpenCheckout(false)} />
                </div>
            </div>
        </div>
    )
}

export default RenderRealBasketProducts