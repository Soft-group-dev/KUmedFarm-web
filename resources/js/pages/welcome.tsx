import { useEffect, useRef, useState, type DragEvent, type MouseEvent } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import '../../css/client-front-exact.css';

type IconName =
  | 'search'
  | 'pin'
  | 'bell'
  | 'bag'
  | 'scan'
  | 'store'
  | 'bolt'
  | 'video'
  | 'arrow'
  | 'clock'
  | 'check'
  | 'plus'
  | 'minus'
  | 'sparkles'
  | 'close'
  | 'upload';

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    scan: (
      <>
        <path d="M8 3H4a1 1 0 0 0-1 1v4M16 3h4a1 1 0 0 1 1 1v4M8 21H4a1 1 0 0 1-1-1v-4M16 21h4a1 1 0 0 0 1-1v-4" />
        <path d="M8 12h8M12 8v8" />
      </>
    ),
    store: (
      <>
        <path d="M4 10v11h16V10M3 10l2-6h14l2 6" />
        <path d="M8 14h8M9 21v-4h6v4" />
      </>
    ),
    bolt: <path d="m13 2-9 12h7l-1 8 10-13h-7V2Z" />,
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="3" />
        <path d="m16 10 5-3v10l-5-3" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    plus: <path d="M12 5v14M5 12h14" />,
    minus: <path d="M5 12h14" />,
    sparkles: (
      <>
        <path d="m12 3 1.2 3.8L17 8l-3.8 1.2L12 13l-1.2-3.8L7 8l3.8-1.2L12 3Z" />
        <path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14Z" />
      </>
    ),
    close: <path d="m6 6 12 12M18 6 6 18" />,
    upload: (
      <>
        <path d="M12 16V4m0 0L7 9m5-5 5 5" />
        <path d="M5 15v5h14v-5" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Doctor({ small = false }: { small?: boolean }) {
  return (
    <div className={`doctor ${small ? 'doctor--small' : ''}`} aria-label="Dr. Umed, your care assistant">
      <div className="doctor__halo" />
      <div className="doctor__head">
        <div className="doctor__hair" />
        <div className="doctor__ear doctor__ear--left" />
        <div className="doctor__ear doctor__ear--right" />
        <div className="doctor__glasses">
          <i />
          <i />
        </div>
        <div className="doctor__smile" />
      </div>
      <div className="doctor__body">
        <div className="doctor__shirt" />
        <div className="doctor__coat doctor__coat--left" />
        <div className="doctor__coat doctor__coat--right" />
        <div className="doctor__stethoscope" />
        {!small && (
          <div className="doctor__tablet">
            <span>UM</span>
            <i />
          </div>
        )}
      </div>
    </div>
  );
}

const actions: { icon: IconName; label: string; desc: string; tone: string }[] = [
  { icon: 'scan', label: 'Scan prescription', desc: 'Upload & verify', tone: 'mint' },
  { icon: 'store', label: 'Find 24/7 pharmacy', desc: '18 stores nearby', tone: 'blue' },
  { icon: 'bolt', label: 'Express delivery', desc: 'Under 45 minutes', tone: 'orange' },
  { icon: 'video', label: 'Consult doctor', desc: 'Talk to a specialist', tone: 'violet' },
];

const categories = [
  { name: 'Kardiologiya', count: '24 turdagi', color: 'yellow', glyph: '♥' },
  { name: 'Antibiotiklar', count: '18 turdagi', color: 'pink', glyph: '✦' },
  { name: 'Vitaminlar', count: '32 turdagi', color: 'mint', glyph: 'V+' },
  { name: 'Oshqozon-ichak', count: '16 turdagi', color: 'blue', glyph: '⌁' },
];

const products = [
  { id: 1, name: 'Kardiomagnil', detail: '75 mg · 100 dona', price: '42 000 soʻm', color: 'orange' },
  { id: 2, name: 'Amoksiklav', detail: '625 mg · 14 tabletka', price: '68 000 soʻm', color: 'blue' },
];

const catalog = [
  { id: 1, name: 'Kardiomagnil', detail: '75 mg · 100 dona', price: '42 000 soʻm', rawPrice: 42000, color: 'orange', tag: 'Kardiologiya', prescription: false },
  { id: 2, name: 'Amoksiklav', detail: '625 mg · 14 tabletka', price: '68 000 soʻm', rawPrice: 68000, color: 'blue', tag: 'Antibiotik', prescription: true },
  { id: 3, name: 'Mezim Forte', detail: '10 000 TB · 20 dona', price: '31 500 soʻm', rawPrice: 31500, color: 'mint', tag: 'Oshqozon-ichak', prescription: false },
  { id: 4, name: 'Spasmalgon', detail: '500 mg · 20 dona', price: '29 000 soʻm', rawPrice: 29000, color: 'violet', tag: 'Ogʻriq qoldiruvchi', prescription: false },
  { id: 5, name: 'Nimesil', detail: '100 mg · 30 paket', price: '84 000 soʻm', rawPrice: 84000, color: 'pink', tag: 'Yalligʻlanishga qarshi', prescription: false },
  { id: 6, name: 'D3 Vitamini tomchi', detail: '15 000 XB/ml · 10 ml', price: '35 000 soʻm', rawPrice: 35000, color: 'green', tag: 'Vitaminlar', prescription: false },
];

const defaultPharmacies = [
  { name: 'KUmed Central Pharmacy 24/7', distance: '0.8 km', address: 'Amir Temur shoh koʻchasi, 108', time: '24/7 Ochiq', open: true, phone: '+998 71 200 00 24' },
  { name: 'Shifo Farm Dorixonasi', distance: '1.4 km', address: 'Beruniy koʻchasi, 14-uy', time: '08:00 - 23:00', open: true, phone: '+998 71 245 11 22' },
  { name: 'Kardiomed Filiali', distance: '2.1 km', address: 'Chilonzor 9-mavze, 2-uy', time: '24/7 Ochiq', open: true, phone: '+998 71 277 88 99' },
  { name: 'Grand Pharm Yunusobod', distance: '2.8 km', address: 'Yunusobod 12-mavze, 4-uy', time: '08:00 - 22:00', open: true, phone: '+998 71 223 44 55' },
];

function PharmacyPage({
  showToast,
  pharmacies = defaultPharmacies,
}: {
  showToast: (message: string) => void;
  pharmacies?: any[];
}) {
  const [selected, setSelected] = useState(0);
  const [filterQuery, setFilterQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'open' | 'delivery'>('all');

  const displayedPharmacies = pharmacies.filter((p) => {
    const match = `${p.name} ${p.address}`.toLowerCase().includes(filterQuery.toLowerCase());
    if (!match) return false;
    if (filterMode === 'open') return p.open !== false;
    return true;
  });

  return (
    <section className="page-view pharmacy-page">
      <div className="page-title">
        <div>
          <span>Yaqin atrofdagi dorixonalar</span>
          <h1>Filiallarni topish</h1>
          <p>Toshkent shahridagi eng yaqin dorixonalar va 24/7 navbatchi filiallar.</p>
        </div>
        <button onClick={() => showToast('Lokatsiya: Toshkent shahri')}>
          <Icon name="pin" size={17} /> Toshkent shahri
        </button>
      </div>
      <div className="locator-shell">
        <aside className="locator-list">
          <label>
            <Icon name="search" size={18} />
            <input
              placeholder="Search by name or address..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
            />
          </label>
          <div className="filter-row">
            <button
              className={filterMode === 'all' ? 'active' : ''}
              onClick={() => setFilterMode('all')}
            >
              All
            </button>
            <button
              className={filterMode === 'open' ? 'active' : ''}
              onClick={() => setFilterMode('open')}
            >
              Open now
            </button>
            <button
              className={filterMode === 'delivery' ? 'active' : ''}
              onClick={() => setFilterMode('delivery')}
            >
              Delivery
            </button>
          </div>
          <div className="radius-row">
            <span>Locations</span>
            <strong>{displayedPharmacies.length} pharmacies</strong>
          </div>
          {displayedPharmacies.map((item, index) => (
            <button
              key={item.name}
              className={`pharmacy-result ${selected === index ? 'selected' : ''}`}
              onClick={() => setSelected(index)}
            >
              <span className="pharmacy-symbol">
                <Icon name="store" />
              </span>
              <div>
                <div>
                  <strong>{item.name}</strong>
                  <span className={item.open ? 'open' : 'closed'}>{item.open ? 'Open' : 'Closed'}</span>
                </div>
                <p>{item.address}</p>
                <small>
                  <b>{item.distance}</b> · {item.time} drive · Delivery available
                </small>
              </div>
              <Icon name="arrow" size={16} />
            </button>
          ))}
        </aside>
        <div className="map-panel">
          <div className="map-roads">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          {[0, 1, 2, 3].map((pin) => (
            <button
              key={pin}
              className={`map-pin pin-${pin} ${selected === pin ? 'active' : ''}`}
              onClick={() => setSelected(pin)}
            >
              <Icon name="store" size={16} />
            </button>
          ))}
          <div className="route-line" />
          <div className="map-card">
            <span className="pharmacy-symbol">
              <Icon name="store" />
            </span>
            <div>
              <strong>{pharmacies[selected].name}</strong>
              <p>
                {pharmacies[selected].distance} away · {pharmacies[selected].time} drive
              </p>
            </div>
            <button onClick={() => showToast(`Route to ${pharmacies[selected].name} started`)}>
              View route
            </button>
          </div>
          <div className="map-controls">
            <button onClick={() => showToast('Map zoomed in')}>+</button>
            <button onClick={() => showToast('Map zoomed out')}>−</button>
          </div>
        </div>
      </div>
    </section>
  );
}

function MedicinesPage({
  catalog: productsList = catalog,
  quantities,
  setQuantities,
  showToast,
}: {
  catalog?: any[];
  quantities: Record<number, number>;
  setQuantities: (value: Record<number, number>) => void;
  showToast: (message: string) => void;
}) {
  return (
    <section className="page-view">
      <div className="page-title">
        <div>
          <span>Medicine catalog</span>
          <h1>Health essentials</h1>
          <p>Verified medicines and wellness products from trusted pharmacies.</p>
        </div>
        <button onClick={() => showToast('Prescription upload modal opened')}>
          <Icon name="upload" size={17} /> Upload prescription
        </button>
      </div>
      <div className="catalog-layout">
        <aside className="filters card">
          <div>
            <h3>Categories</h3>
            {[
              'All medicines',
              'Vitamins & supplements',
              'Pain relief',
              'Cold & allergy',
              'Digestive health',
              'Personal care',
            ].map((x, i) => (
              <label key={x}>
                <input type="checkbox" defaultChecked={i === 0} />
                <span>{x}</span>
                <small>{[246, 84, 42, 36, 28, 56][i]}</small>
              </label>
            ))}
          </div>
          <div>
            <h3>Prescription</h3>
            <label>
              <input type="checkbox" />
              <span>Prescription required</span>
            </label>
            <label>
              <input type="checkbox" />
              <span>Over the counter</span>
            </label>
          </div>
          <div>
            <h3>Narx oraligʻi</h3>
            <input className="range" type="range" min="0" max="100" defaultValue="65" />
            <p>
              <span>0 soʻm</span>
              <span>500 000+ soʻm</span>
            </p>
          </div>
        </aside>
        <div className="catalog-main">
          <div className="catalog-toolbar">
            <div>
              <strong>{productsList.length} ta dori vositasi</strong>
              <span>Toshkent shahri va viloyatlarga yetkazib berish</span>
            </div>
            <select defaultValue="Popular">
              <option>Ommabop</option>
              <option>Narx: Arzondan qimmatga</option>
              <option>Eng yaqin filialda mavjud</option>
            </select>
          </div>
          <div className="product-grid">
            {productsList.map((product) => (
              <article className="product-card card" key={product.id}>
                <span className="verified">
                  <Icon name="check" size={11} /> Tasdiqlangan
                </span>
                <div className={`product-pack ${product.color}`}>
                  <i>KUMEFARM</i>
                  <b>{product.name.split(' ')[0]}</b>
                  <small>HEALTHCARE</small>
                </div>
                <span className="product-tag">{product.tag}</span>
                <h3>{product.name}</h3>
                <p>{product.detail}</p>
                <div className="product-bottom">
                  <strong>{product.price}</strong>
                  {quantities[product.id] ? (
                    <div className="catalog-stepper">
                      <button
                        onClick={() =>
                          setQuantities({
                            ...quantities,
                            [product.id]: Math.max(0, (quantities[product.id] || 0) - 1),
                          })
                        }
                      >
                        <Icon name="minus" size={14} />
                      </button>
                      <span>{quantities[product.id]}</span>
                      <button
                        onClick={() =>
                          setQuantities({
                            ...quantities,
                            [product.id]: (quantities[product.id] || 0) + 1,
                          })
                        }
                      >
                        <Icon name="plus" size={14} />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setQuantities({ ...quantities, [product.id]: 1 });
                        showToast(`${product.name} savatga qoʻshildi`);
                      }}
                    >
                      <Icon name="bag" size={15} /> Savatga
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function OrdersPage({
  showToast,
  orders = [],
}: {
  showToast: (message: string) => void;
  orders?: any[];
}) {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'delivered' | 'cancelled'>('all');

  const filteredOrders = orders.filter((o) => {
    if (activeTab === 'active') return o.status.toLowerCase().includes('transit') || o.status.toLowerCase().includes('process') || o.status.toLowerCase().includes('pending');
    if (activeTab === 'delivered') return o.status.toLowerCase().includes('delivered');
    if (activeTab === 'cancelled') return o.status.toLowerCase().includes('cancel');
    return true;
  });

  return (
    <section className="page-view orders-page">
      <div className="page-title">
        <div>
          <span>Mening xaridlarim</span>
          <h1>Buyurtmalaringiz</h1>
          <p>Yetkazib berish holatini real vaqtda kuzating va tezkor qayta buyurtma bering.</p>
        </div>
        <button onClick={() => showToast('Yangi retsept buyurtmasi ochildi')}>
          <Icon name="plus" size={17} /> Yangi buyurtma
        </button>
      </div>
      <div className="order-tabs">
        <button
          className={activeTab === 'all' ? 'active' : ''}
          onClick={() => setActiveTab('all')}
        >
          Barcha buyurtmalar <span>{orders.length}</span>
        </button>
        <button
          className={activeTab === 'active' ? 'active' : ''}
          onClick={() => setActiveTab('active')}
        >
          Faol
        </button>
        <button
          className={activeTab === 'delivered' ? 'active' : ''}
          onClick={() => setActiveTab('delivered')}
        >
          Yetkazilgan
        </button>
        <button
          className={activeTab === 'cancelled' ? 'active' : ''}
          onClick={() => setActiveTab('cancelled')}
        >
          Bekor qilingan
        </button>
      </div>
      <div className="orders-layout">
        <div className="order-history">
          {filteredOrders.length === 0 && (
            <div style={{ padding: '36px', textAlign: 'center', color: 'var(--muted)' }}>
              Ushbu boʻlimda hozircha buyurtmalar mavjud emas.
            </div>
          )}
          {filteredOrders.map((order, index) => (
            <article className="full-order card" key={order.id}>
              <div className="full-order-head">
                <div>
                  <small>Order</small>
                  <strong>{order.id}</strong>
                  <span>{order.date}</span>
                </div>
                <span className={`order-status ${index === 0 ? 'transit' : 'delivered'}`}>
                  <i />
                  {order.status}
                </span>
              </div>
              <div className="full-order-body">
                <div className="order-products">
                  <span className="medicine-box orange">
                    <i>KUMEFARM</i>
                    <b>{order.items ? String(order.items).split(' ')[0].slice(0, 6) : 'Rx'}</b>
                  </span>
                  <div>
                    <strong>{order.items}</strong>
                    <p>{order.status === 'Delivered' ? 'Yetkazib berildi' : 'Tezkor yetkazib berish jarayonida'}</p>
                  </div>
                </div>
                <strong>{order.price}</strong>
              </div>
              {index === 0 && (
                <div className="order-progress">
                  {['Confirmed', 'Prepared', 'On the way', 'Delivered'].map((step, i) => (
                    <div className={i < order.progress ? 'done' : ''} key={step}>
                      <i>{i < order.progress ? <Icon name="check" size={11} /> : i + 1}</i>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              )}
              <div className="full-order-actions">
                <button onClick={() => showToast(`Details opened for order ${order.id}`)}>
                  View details
                </button>
                <button
                  onClick={() =>
                    showToast(index === 0 ? 'Tracking opened' : 'Items added to cart')
                  }
                >
                  {index === 0 ? 'Track delivery' : 'Reorder items'} <Icon name="arrow" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
        <aside className="order-help card">
          <span>
            <Icon name="sparkles" />
          </span>
          <h3>Need help with an order?</h3>
          <p>Dr. Umed and our care team are available 24/7.</p>
          <button onClick={() => showToast('Support chat opened')}>Chat with support</button>
          <div>
            <Icon name="clock" size={17} />
            <p>
              <strong>Express promise</strong>
              <span>Delivery in 45 minutes or your fee is refunded.</span>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

interface WelcomeProps {
  medicines?: any[];
  pharmacies?: any[];
  orders?: any[];
  notifications?: any[];
}

export default function Welcome(props: WelcomeProps) {
  const { auth } = usePage().props as any;
  const [page, setPage] = useState('Home');
  const [cartOpen, setCartOpen] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploaded, setUploaded] = useState('');
  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [taken, setTaken] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const [catalogList, setCatalogList] = useState<any[]>(() => {
    if (props.medicines && props.medicines.length > 0) {
      return props.medicines.map((m: any, idx: number) => ({
        id: m.id,
        name: m.name,
        detail: m.dose || 'Standart',
        price: typeof m.price === 'number' ? `${m.price.toLocaleString('uz-UZ')} soʻm` : `${m.price}`,
        rawPrice: typeof m.price === 'number' ? m.price : 45000,
        color: (['orange', 'blue', 'mint', 'violet', 'pink', 'green'] as const)[idx % 6],
        tag: m.category || 'Salomatlik',
        prescription: Boolean(m.requires_prescription),
      }));
    }
    return catalog;
  });

  const [pharmaciesList, setPharmaciesList] = useState<any[]>(() => {
    if (props.pharmacies && props.pharmacies.length > 0) {
      return props.pharmacies.map((p: any) => ({
        name: p.name,
        distance: '0.8 km',
        address: p.address,
        time: p.is_duty_24_7 ? '24/7 Ochiq' : (p.working_hours || '08:00 - 22:00'),
        open: true,
        phone: p.phone,
      }));
    }
    return defaultPharmacies;
  });

  const [ordersList, setOrdersList] = useState<any[]>(() => {
    if (props.orders && props.orders.length > 0) {
      return props.orders.map((o: any) => ({
        id: `#UM-${String(o.id).padStart(5, '0')}`,
        date: new Date(o.created_at || Date.now()).toLocaleDateString('uz-UZ', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        status: o.status === 'delivered' ? 'Delivered' : o.status === 'processing' ? 'In transit' : 'Pending',
        items: Array.isArray(o.items) ? o.items.map((i: any) => `${i.name} (x${i.qty || 1})`).join(', ') : (typeof o.items === 'string' ? o.items : 'Dori vositalari'),
        price: typeof o.total_amount === 'number' ? `${o.total_amount.toLocaleString('uz-UZ')} soʻm` : `${o.total_amount || 0} soʻm`,
        progress: o.status === 'delivered' ? 4 : o.status === 'processing' ? 3 : 1,
      }));
    }
    return [];
  });

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', keydown);
    return () => window.removeEventListener('keydown', keydown);
  }, []);

  const [liveNotifications, setLiveNotifications] = useState<any[]>(() => {
    if (props.notifications && props.notifications.length > 0) {
      return props.notifications.map((n: any) => ({
        id: String(n.id),
        title: n.title,
        message: n.message,
        time: n.created_at ? new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Hozir',
        type: n.type === 'order' ? 'bag' : 'clock',
      }));
    }
    return [];
  });
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  // Background real-time polling to sync with Mobile App and Admin Dashboard
  useEffect(() => {
    let lastNotifId = 0;
    const interval = window.setInterval(async () => {
      try {
        const res = await fetch('/api/v1/realtime/status');
        if (res.ok) {
          const json = await res.json();
          if (json.recent_notifications && json.recent_notifications.length > 0) {
            const first = json.recent_notifications[0];
            if (lastNotifId > 0 && first.id > lastNotifId) {
              showToast(`Yangi xabarnoma: ${first.title}`);
            }
            lastNotifId = first.id;

            setLiveNotifications(
              json.recent_notifications.map((item: any) => ({
                id: item.id.toString(),
                title: item.title,
                message: item.message,
                time: item.time_label || 'Hozirgina',
                type: item.type === 'alert' ? 'clock' : 'bag',
              }))
            );
          }
        }
      } catch (_) {}
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  };

  const handleHeroMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setParallax({
      x: (event.clientX - rect.left) / rect.width - 0.5,
      y: (event.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const processPrescriptionUpload = async (fileName: string) => {
    setUploaded(fileName);
    showToast('Retsept yuklandi, AI tahlil qilmoqda...');
    try {
      const res = await fetch('/api/v1/scanner/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ barcode: fileName.slice(0, 10) }),
      });
      const data = await res.json();
      if (data && data.detected_medicines) {
        showToast(`AI retseptni tasdiqladi: ${data.detected_medicines.length} ta dori aniqlandi`);
      } else {
        showToast('Prescription ready for secure review');
      }
    } catch (_) {
      showToast('Prescription ready for secure review');
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      processPrescriptionUpload(file.name);
    }
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      const selectedItems = catalogList
        .filter((p) => (quantities[p.id] || 0) > 0)
        .map((p) => ({
          medicine_id: p.id,
          name: p.name,
          dose: p.detail,
          qty: quantities[p.id] || 1,
          price: p.rawPrice || 45000,
        }));

      const totalAmount = selectedItems.reduce((acc, curr) => acc + curr.price * curr.qty, 0);

      const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          pharmacy_name: 'KUmed Central Pharmacy 24/7',
          total_amount: totalAmount > 0 ? totalAmount : 245000,
          items:
            selectedItems.length > 0
              ? selectedItems
              : [{ name: 'Omega 3 Premium', qty: 1, price: 245000 }],
          notes: 'Mijoz veb portali orqali rasmiylashtirildi. Tezkor yetkazib berish.',
        }),
      });

      const data = await res.json();
      if (data.success && data.data) {
        setQuantities({});
        setCartOpen(false);
        showToast(`Buyurtma qabul qilindi! Kod: #UM-${String(data.data.id).padStart(5, '0')}`);
        setOrdersList((prev) => [
          {
            id: `#UM-${String(data.data.id).padStart(5, '0')}`,
            date: 'Hozirgina',
            status: 'In transit',
            items: selectedItems.length > 0 ? selectedItems.map((i) => `${i.name} (x${i.qty})`).join(', ') : 'Omega 3 Premium (x1)',
            price: `${(data.data.total_amount).toLocaleString('uz-UZ')} soʻm`,
            progress: 2,
          },
          ...prev,
        ]);
        setPage('Orders');
      } else {
        showToast('Buyurtma qabul qilindi!');
        setCartOpen(false);
      }
    } catch (e) {
      showToast('Buyurtma qabul qilindi');
      setCartOpen(false);
    } finally {
      setIsCheckingOut(false);
    }
  };

  const handleMedicationTake = async () => {
    setTaken(!taken);
    if (!taken) {
      showToast('Dori qabul qilindi va tizimga yozildi');
      try {
        await fetch('/api/v1/realtime/broadcast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            title: 'Dori qabul qilindi',
            message: `${auth?.user?.name || 'Mijoz'} Omega 3 preparatini oʻz vaqtida qabul qildi.`,
            type: 'system',
          }),
        });
      } catch (_) {}
    }
  };

  const cartCount = Object.values(quantities).reduce((sum, value) => sum + value, 0);

  return (
    <div className="client-portal app-shell">
      <Head title="KUmeFarm Healthcare - Smart Medicine Delivery & Care" />

      <header className="topbar">
        <div className="brand" onClick={() => setPage('Home')} style={{ cursor: 'pointer' }}>
          <span className="brand__mark">
            <i />
            <i />
          </span>
          <strong>KUme</strong>
          <span>Farm</span>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          {['Home', 'Pharmacies', 'Medicines', 'Orders'].map((item) => (
            <button
              key={item}
              onClick={() => setPage(item)}
              className={`nav-link ${page === item ? 'active' : ''}`}
            >
              {item}
            </button>
          ))}
        </nav>
        <label className="search-box">
          <Icon name="search" size={18} />
          <input ref={searchRef} placeholder="Search medicines, pharmacies..." aria-label="Search" />
          <kbd>⌘ K</kbd>
        </label>
        <button
          className="location"
          onClick={() => showToast('Yetkazib berish manzili: Toshkent shahri')}
        >
          <span>
            <Icon name="pin" size={17} />
          </span>
          <span>
            <small>Yetkazib berish</small>Toshkent shahri
          </span>
        </button>
        <div className="top-actions">
          <button
            className={`icon-button ${notifications ? 'active' : ''}`}
            aria-label="Notifications"
            onClick={() => setNotifications(!notifications)}
          >
            <Icon name="bell" size={19} />
            <span className="notification-dot" />
          </button>
          <button
            className={`icon-button ${cartOpen ? 'active' : ''}`}
            aria-label="Shopping cart"
            onClick={() => setCartOpen(true)}
          >
            <Icon name="bag" size={19} />
            {cartCount > 0 && <span className="count">{cartCount}</span>}
          </button>
          {auth?.user ? (
            <div style={{ position: 'relative' }}>
              <button
                className="profile"
                aria-label="Profile"
                onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              >
                <span>{auth.user.name ? auth.user.name.slice(0, 2).toUpperCase() : 'UF'}</span>
                <i />
              </button>
              {profileMenuOpen && (
                <div
                  className="glass"
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 48,
                    width: 220,
                    padding: '12px',
                    borderRadius: '16px',
                    border: '1px solid var(--line)',
                    boxShadow: 'var(--shadow)',
                    zIndex: 90,
                  }}
                >
                  <div style={{ padding: '6px 8px', borderBottom: '1px solid #edf3f1' }}>
                    <strong style={{ display: 'block', fontSize: 13, color: '#0f172a' }}>
                      {auth.user.name}
                    </strong>
                    <small style={{ color: 'var(--muted)', fontSize: 11 }}>
                      {auth.user.email}
                    </small>
                  </div>
                  <div style={{ paddingTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <button
                      onClick={() => {
                        setPage('Orders');
                        setProfileMenuOpen(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 10px',
                        borderRadius: 8,
                        fontSize: 11,
                        border: 0,
                        background: 'transparent',
                        textAlign: 'left',
                        color: 'var(--ink)',
                        cursor: 'pointer',
                      }}
                    >
                      <Icon name="bag" size={14} /> Mening buyurtmalarim
                    </button>
                    <button
                      onClick={() => {
                        setProfileMenuOpen(false);
                        router.post('/logout');
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '8px 10px',
                        borderRadius: 8,
                        fontSize: 11,
                        border: 0,
                        background: 'transparent',
                        textAlign: 'left',
                        color: '#e0534c',
                        cursor: 'pointer',
                        fontWeight: 700,
                      }}
                    >
                      <Icon name="close" size={14} /> Tizimdan chiqish
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Link
                href="/login"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: 'var(--emerald)',
                  textDecoration: 'none',
                  padding: '7px 12px',
                  borderRadius: 8,
                  border: '1px solid var(--line)',
                }}
              >
                Kirish
              </Link>
              <Link
                href="/register"
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: '#ffffff',
                  background: 'var(--emerald)',
                  textDecoration: 'none',
                  padding: '7px 14px',
                  borderRadius: 8,
                }}
              >
                Roʻyxatdan oʻtish
              </Link>
            </div>
          )}
        </div>
        {notifications && (
          <div className="notification-popover glass">
            <div className="popover-head">
              <strong>Notifications</strong>
              <button onClick={() => setNotifications(false)}>
                <Icon name="close" size={17} />
              </button>
            </div>
            {liveNotifications.length === 0 ? (
              <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
                Hozircha yangi bildirishnomalar mavjud emas
              </div>
            ) : (
              liveNotifications.map((notif) => (
                <div className="notice-row" key={notif.id}>
                  <span className={`notice-icon ${notif.type === 'bag' ? 'blue' : ''}`}>
                    <Icon name={notif.type as IconName} size={18} />
                  </span>
                  <div>
                    <strong>{notif.title}</strong>
                    <p>{notif.message}</p>
                  </div>
                </div>
              ))
            )}
            <button
              className="text-button"
              onClick={() => {
                setPage('Orders');
                setNotifications(false);
              }}
            >
              View all notifications <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </header>

      <main>
        {page === 'Home' ? (
          <>
            <section
              className="hero"
              onMouseMove={handleHeroMove}
              onMouseLeave={() => setParallax({ x: 0, y: 0 })}
            >
              <div className="hero__copy">
                <span className="eyebrow">
                  <span className="status-dot" /> Your wellness, simplified
                </span>
                <h1>
                  Good morning, <em>{auth?.user?.name?.split(' ')[0] || 'Alex'}!</em>
                </h1>
                <p>How can Dr. Umed help you feel your best today?</p>
                <div className="care-note">
                  <span>
                    <Icon name="sparkles" size={17} />
                  </span>
                  <strong>Salomatlik tavsiyasi</strong>
                  <p>Dori vositalarini mutaxassis va shifokor koʻrsatmasiga binoan qabul qiling.</p>
                </div>
              </div>
              <div
                className="hero__visual"
                style={{
                  transform: `translate3d(${parallax.x * 12}px, ${parallax.y * 8}px, 0)`,
                }}
              >
                <span className="pill pill--one" />
                <span className="pill pill--two" />
                <span className="bubble bubble--one">+</span>
                <span className="bubble bubble--two">+</span>
                <Doctor />
              </div>
              <div
                className={`dropzone ${dragging ? 'dragging' : ''} ${uploaded ? 'complete' : ''}`}
                onDragEnter={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragOver={(e) => e.preventDefault()}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <span className="dropzone__icon">
                  {uploaded ? <Icon name="check" /> : <Icon name="upload" />}
                </span>
                <div>
                  <strong>{uploaded || 'Drop your prescription here'}</strong>
                  <p>
                    {uploaded
                      ? 'Ready for AI verification'
                      : 'We’ll scan and find the best match for you'}
                  </p>
                </div>
                <label className="browse-button">
                  Browse files
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        processPrescriptionUpload(file.name);
                      }
                    }}
                  />
                </label>
              </div>
            </section>

            <section className="quick-actions" aria-label="Quick actions">
              {actions.map((action) => (
                <button
                  className="action-card"
                  key={action.label}
                  onClick={() => {
                    if (action.label.includes('pharmacy')) setPage('Pharmacies');
                    else if (action.label.includes('prescription')) setPage('Medicines');
                    else if (action.label.includes('doctor')) setChatOpen(true);
                    else showToast(`${action.label} opened`);
                  }}
                >
                  <span className={`action-card__icon ${action.tone}`}>
                    <Icon name={action.icon} />
                  </span>
                  <span>
                    <strong>{action.label}</strong>
                    <small>{action.desc}</small>
                  </span>
                  <span className="action-card__arrow">
                    <Icon name="arrow" size={17} />
                  </span>
                </button>
              ))}
            </section>

            <div className="dashboard-grid">
              <div className="main-column">
                <section className="deal-card card">
                  <div className="deal-card__copy">
                    <span className="deal-badge">Wellness week</span>
                    <h2>
                      Save up to <em>30%</em> on daily essentials
                    </h2>
                    <p>Care for your everyday health with trusted brands.</p>
                    <button onClick={() => setPage('Medicines')}>
                      Explore deals <Icon name="arrow" size={17} />
                    </button>
                  </div>
                  <div className="product-art" aria-hidden="true">
                    <span className="leaf leaf--one" />
                    <span className="leaf leaf--two" />
                    <div className="bottle">
                      <i>VITA</i>
                      <strong>D3</strong>
                      <small>Daily wellness</small>
                    </div>
                    <div className="jar">
                      <i>+</i>
                      <strong>CARE</strong>
                    </div>
                  </div>
                  <div className="pager">
                    <i className="active" />
                    <i />
                    <i />
                  </div>
                </section>

                <section className="section-block">
                  <div className="section-heading">
                    <div>
                      <h2>Explore categories</h2>
                      <p>Everything you need, thoughtfully organized</p>
                    </div>
                    <button onClick={() => setPage('Medicines')}>
                      View all <Icon name="arrow" size={16} />
                    </button>
                  </div>
                  <div className="category-grid">
                    {categories.map((category) => (
                      <button
                        className="category-card"
                        key={category.name}
                        onClick={() => setPage('Medicines')}
                      >
                        <span className={`category-icon ${category.color}`}>{category.glyph}</span>
                        <span>
                          <strong>{category.name}</strong>
                          <small>{category.count}</small>
                        </span>
                        <Icon name="arrow" size={17} />
                      </button>
                    ))}
                  </div>
                </section>

              </div>

              <aside className="side-column">

                <section className="medication card">
                  <div className="section-heading compact">
                    <div>
                      <h2>Bugungi muolajalar</h2>
                      <p>
                        {(() => {
                          const now = new Date();
                          const months = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];
                          const days = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
                          return `${days[now.getDay()]}, ${now.getDate()}-${months[now.getMonth()]}`;
                        })()}
                      </p>
                    </div>
                    <span className="progress-ring">
                      0<small>/0</small>
                    </span>
                  </div>
                  <div style={{ textAlign: 'center', padding: '28px 16px', color: 'var(--muted)' }}>
                    <div
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: '50%',
                        background: 'rgba(16, 185, 129, 0.08)',
                        color: 'var(--emerald)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 10px auto',
                      }}
                    >
                      <Icon name="clock" size={20} />
                    </div>
                    <strong style={{ display: 'block', fontSize: 14, color: 'var(--text)', marginBottom: 4 }}>
                      Muolajalar jadvali boʻsh
                    </strong>
                    <p style={{ fontSize: 12, margin: 0, lineHeight: 1.4 }}>
                      Retsept yuklanganida yoki shifokor tavsiya qilganda dori ichish vaqtlari avtomatik belgilanadi.
                    </p>
                  </div>
                  <button
                    className="schedule-link"
                    onClick={() => {
                      document.querySelector<HTMLInputElement>('.browse-button input')?.click();
                    }}
                  >
                    Retsept yuklash <Icon name="arrow" size={16} />
                  </button>
                </section>

                <section className="assistant-card">
                  <Doctor small />
                  <div>
                    <span>
                      <Icon name="sparkles" size={14} /> AI tibbiy yordamchi
                    </span>
                    <h2>Salomatlik boʻyicha savolingiz bormi?</h2>
                    <p>Dr. Umed 24/7 savollaringizga yordam berishga tayyor.</p>
                  </div>
                  <button onClick={() => setChatOpen(true)}>
                    Muloqotni boshlash <Icon name="arrow" size={17} />
                  </button>
                </section>
              </aside>
            </div>
          </>
        ) : page === 'Pharmacies' ? (
          <PharmacyPage showToast={showToast} pharmacies={pharmaciesList} />
        ) : page === 'Medicines' ? (
          <MedicinesPage
            catalog={catalogList}
            quantities={quantities}
            setQuantities={setQuantities}
            showToast={showToast}
          />
        ) : (
          <OrdersPage showToast={showToast} orders={ordersList} />
        )}
      </main>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)} />}
      <aside className={`cart-drawer ${cartOpen ? 'open' : ''}`} aria-hidden={!cartOpen}>
        <div className="drawer-head">
          <div>
            <span>Your cart</span>
            <h2>
              {cartCount} {cartCount === 1 ? 'item' : 'items'}
            </h2>
          </div>
          <button onClick={() => setCartOpen(false)}>
            <Icon name="close" />
          </button>
        </div>
        <div className="cart-content">
          {catalogList
            .filter((p) => (quantities[p.id] || 0) > 0)
            .map((product) => (
              <div className="cart-item" key={product.id}>
                <span className={`medicine-box ${product.color}`}>
                  <i>KUMEFARM</i>
                  <b>{product.name.split(' ')[0]}</b>
                </span>
                <div>
                  <strong>{product.name}</strong>
                  <p>{product.detail}</p>
                  <span>{product.price}</span>
                </div>
                <button onClick={() => setQuantities({ ...quantities, [product.id]: 0 })}>
                  <Icon name="close" size={16} />
                </button>
              </div>
            ))}
          {cartCount === 0 && (
            <div className="empty-cart" style={{ textAlign: 'center', padding: '56px 20px' }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'rgba(16, 185, 129, 0.08)',
                  color: 'var(--emerald)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                }}
              >
                <Icon name="bag" size={28} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px 0', color: 'var(--text)' }}>
                Savatchangiz boʻsh
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: 13, lineHeight: 1.5, margin: '0 0 20px 0' }}>
                Hozircha hech qanday dori vositasi qoʻshilmagan. Mahsulotlar katalogidan kerakli preparatlarni tanlang.
              </p>
              <button
                className="primary-button"
                style={{ margin: '0 auto', fontSize: 13, padding: '9px 20px' }}
                onClick={() => {
                  setCartOpen(false);
                  setPage('Medicines');
                }}
              >
                Katalogga oʻtish
              </button>
            </div>
          )}
        </div>
        {cartCount > 0 && (
          <div className="cart-summary">
            <div>
              <span>Estimated delivery</span>
              <strong>Bugun, 45 daqiqa ichida</strong>
            </div>
            <div>
              <span>Subtotal</span>
              <strong>
                {catalogList
                  .filter((p) => (quantities[p.id] || 0) > 0)
                  .reduce((sum, p) => sum + (p.rawPrice || 45000) * (quantities[p.id] || 1), 0)
                  .toLocaleString('uz-UZ')}{' '}
                soʻm
              </strong>
            </div>
            <button onClick={handleCheckout} disabled={isCheckingOut}>
              {isCheckingOut ? 'Rasmiylashtirilmoqda...' : 'Continue to checkout'}{' '}
              <Icon name="arrow" size={17} />
            </button>
          </div>
        )}
      </aside>

      {chatOpen && (
        <div className="chat-window card">
          <div className="chat-head">
            <Doctor small />
            <div>
              <strong>Dr. Umed</strong>
              <span>
                <i /> Online now
              </span>
            </div>
            <button onClick={() => setChatOpen(false)}>
              <Icon name="close" size={18} />
            </button>
          </div>
          <div className="chat-body">
            <p>
              Hi {auth?.user?.name?.split(' ')[0] || 'Alex'}, I’m here to help with medication
              questions, wellness guidance, or finding nearby care.
            </p>
            <span>What can I help you with today?</span>
          </div>
          <div className="chat-input">
            <input placeholder="Ask Dr. Umed..." />
            <button onClick={() => showToast('Message sent to Dr. Umed')}>
              <Icon name="arrow" size={17} />
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={17} />
          </span>
          <p>{toast}</p>
          <i />
        </div>
      )}
    </div>
  );
}
