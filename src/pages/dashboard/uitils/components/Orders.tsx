import React from 'react';
import { baseurl } from '../../../../api/customRequest';
import { Loader } from '../../../../ui/Loader';
import { useQuery } from '@tanstack/react-query';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../../context/Atom';
import axios from 'axios';
import { MdVerified } from 'react-icons/md';
import ButtonComponent from '../../../../ui/ButtonComponent';
import { FaAngleDown } from 'react-icons/fa6';
import { Link } from 'react-router-dom';
import { Paths } from '../../../../context/Paths';
import moment from 'moment';
import { IoIosTimer } from 'react-icons/io';
import { useTranslates } from '../../../../hooks/useTranslations';
import { useSeo } from '../../../../hooks/useSeo';

type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

interface OrderItems {
  id: number;
  order_id: number;
  product_id: number;
  product_name: string;
  quantity: number;
  price: string;
  total: string;
  color_id: number;
  size_id: number;
  color_name: string;
  size_name: string;
  product_image: string;
}

interface OrderInterface {
  id: number;
  order_number: string;
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  comment: string;
  total_amount: string;
  status: OrderStatus;
  created_at: string;
  items: OrderItems[];
}

const Orders: React.FC = () => {
  const lang = useRecoilValue(SelectedLanguageState);

  const { HelmetCustom } = useSeo('dashboard_orders');

  const { translations } = useTranslates();

  const {
    data: userOrders,
    isLoading: isLoading,
    refetch: RefetchOrders,
  } = useQuery<OrderInterface[]>({
    queryKey: ['orders_key', lang],
    queryFn: async () => {
      const res = await axios.get(`${baseurl}orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('tkn_gsv')}`,
        },
      });
      return res.data?.data?.data;
    },
  });

  const [toggle, setToggle] = React.useState<{ [key: number]: boolean }>({});
  const handleToggle = (id: number) => {
    setToggle(prevToggle => ({
      ...prevToggle,
      [id]: !prevToggle[id],
    }));
  };

  const sortedOrders =
    userOrders &&
    userOrders?.sort((a: OrderInterface, b: OrderInterface) => {
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });

  React.useEffect(() => {
    RefetchOrders();
  }, []);

  const [statusMap, setStatusMap] = React.useState<
    Record<number, { text: string; color: string }>
  >({});

  const changeColorByStatus = (orderId: number, status: OrderStatus) => {
    let text: string = '';
    let color: string = '';

    switch (status) {
      case 'cancelled':
        text = translations['legv_edildi'];
        color = '#721c24';
        break;
      case 'completed':
        text = translations['catdirilib'];
        color = '#5FD51F';
        break;
      case 'pending':
        text = translations['gozlemede'];
        color = 'orange';
        break;
      case 'processing':
        text = translations['hazirlanir'];
        color = '#004085';
        break;
      default:
        text = 'ERR: No founded';
        color = '#626467';
    }

    setStatusMap(prev => ({
      ...prev,
      [orderId]: { text, color },
    }));
  };

  React.useEffect(() => {
    if (sortedOrders && sortedOrders.length > 0) {
      sortedOrders.forEach(order => {
        changeColorByStatus(order.id, order.status);
      });
    }
  }, [sortedOrders]);

  if (isLoading) {
    return <Loader />;
  }

  if (userOrders?.length === 0) {
    return <p>{translations['no_order_p']}</p>;
  }

  return (
    <div className="component">
      <HelmetCustom />
      <div className="order-grid">
        {sortedOrders?.map((order: OrderInterface) => (
          <div key={order?.id} className="order-item">
            <div className="order-info">
              <div className="top">
                <div className="suc-title">
                  <MdVerified className="verify" />
                  <h3>{translations['sifaris_verildi']}</h3>
                </div>
                <div className="created-day">
                  <span>
                    <p>{translations['sifarisin_yaranma_tarixi']}:</p>{' '}
                    <IoIosTimer className="time" />
                  </span>
                  <p>{moment(order.created_at).format('DD.MM.YYYY - HH:mm:ss')}</p>
                </div>
              </div>
              <div className="list">
                <p>
                  <strong>{translations['sifaris_nomresi']}:</strong>{' '}
                  {order?.order_number}
                </p>
                <p>
                  <strong>{translations['email']}:</strong> {order?.email}
                </p>
                <p>
                  <strong>{translations['sifarisci_text']}</strong> {order?.first_name}
                </p>
              </div>
            </div>
            <ButtonComponent
              styles={{
                fontSize: '14px',
                padding: '8px 21px',
                gap: '18px',
                cursor: toggle[order?.id] ? 'default' : 'pointer',
              }}
              title={translations['sifaris_terkibindeki_mehsullar']}
              isButton={true}
              onClickFunction={() => {
                handleToggle(order?.id);
              }}
              icon={
                <FaAngleDown
                  className="down"
                  style={{
                    transform: `${
                      toggle[order?.id] ? 'rotate(180deg)' : 'rotate(90deg)'
                    }`,
                  }}
                />
              }
            />
            <div
              className={`items-order ${
                order?.items && order?.items?.length > 0 && toggle[order?.id]
                  ? 'active'
                  : ''
              }`}
            >
              <div className="sub-title">
                <h2 className="titlemain">
                  {translations['sifaris_etdiyiniz_mehsullar']}
                </h2>
                <p>
                  {translations['yaranan_suallarinizla_bagli']}
                  <Link
                    to={`${Paths.contact[lang as keyof typeof Paths.contact]}`}
                    className="get-contact"
                  >
                    {translations['elaqe_yarada']}
                  </Link>
                  {translations['bilersiniz']}
                </p>
              </div>
              {order?.items && order?.items?.length > 0
                ? order?.items?.map((item: OrderItems) => (
                    <div key={item?.id} className="order-item-main">
                      <div className="image-order">
                        <img src={item?.product_image || ''} alt="" />
                      </div>
                      <div className="names">
                        <h3 className="k">{translations['name']}</h3>
                        <h3 className="v">{item?.product_name}</h3>
                      </div>
                      <div className="names">
                        <h3 className="k">{translations['reng']}</h3>
                        <h3 className="v">{item?.color_name}</h3>
                      </div>
                      <div className="names">
                        <h3 className="k">{translations['olcu']}</h3>
                        <h3 className="v">{item?.size_name}</h3>
                      </div>
                      <div className="names">
                        <h3 className="k">{translations['qiymet']}</h3>
                        <h3 className="v">{item?.price} AZN</h3>
                      </div>
                      <div className="names">
                        <h3 className="k">{translations['status']}</h3>
                        <h3
                          style={{
                            color: 'white',
                            backgroundColor: statusMap[order.id]?.color || '#ccc',
                            padding: '2.5px 10px',
                            borderRadius: '2px',
                          }}
                          className="v"
                        >
                          {statusMap[order.id]?.text || '...'}
                        </h3>
                      </div>
                    </div>
                  ))
                : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
