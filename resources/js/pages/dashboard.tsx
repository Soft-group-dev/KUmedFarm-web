import React, { useEffect, useMemo, useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import '../../css/dashboard-exact.css';

type IconName =
  | 'grid'
  | 'order'
  | 'box'
  | 'users'
  | 'doctor'
  | 'analytics'
  | 'settings'
  | 'search'
  | 'bell'
  | 'arrow'
  | 'plus'
  | 'download'
  | 'chevron'
  | 'bag'
  | 'money'
  | 'store'
  | 'warning'
  | 'check'
  | 'clock';

function Icon({ name, size = 19 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="2" />
        <rect x="14" y="3" width="7" height="7" rx="2" />
        <rect x="3" y="14" width="7" height="7" rx="2" />
        <rect x="14" y="14" width="7" height="7" rx="2" />
      </>
    ),
    order: (
      <>
        <path d="M6 3h12v18H6z" />
        <path d="M9 8h6M9 12h6M9 16h4" />
      </>
    ),
    box: (
      <>
        <path d="m4 7 8-4 8 4-8 4-8-4Z" />
        <path d="M4 7v10l8 4 8-4V7M12 11v10" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-4 2-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M17 14c3 .4 4 2.4 4 5" />
      </>
    ),
    doctor: (
      <>
        <path d="M8 3v5a4 4 0 0 0 8 0V3M12 12v3a5 5 0 0 0 5 5" />
        <circle cx="19" cy="17" r="2" />
      </>
    ),
    analytics: (
      <>
        <path d="M4 20V10M10 20V4M16 20v-7M22 20V7" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H3v-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V3h4v.1a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    bell: (
      <>
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
        <path d="M10 21h4" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14M14 7l5 5-5 5" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    download: (
      <>
        <path d="M12 3v12m0 0 5-5m-5 5-5-5" />
        <path d="M4 20h16" />
      </>
    ),
    chevron: <path d="m9 7 5 5-5 5" />,
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    money: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="M16 9c-1-1-7-1-7 1.5s7 .5 7 3S10 16 8 15M12 8v8" />
      </>
    ),
    store: (
      <>
        <path d="M4 10v11h16V10M3 10l2-6h14l2 6" />
        <path d="M9 21v-6h6v6" />
      </>
    ),
    warning: (
      <>
        <path d="m12 3 10 18H2L12 3Z" />
        <path d="M12 9v5M12 17h.01" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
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

const nav = [
  ['Overview', 'grid'],
  ['Orders', 'order'],
  ['Inventory', 'box'],
  ['Customers', 'users'],
  ['Pharmacies', 'store'],
  ['Doctors', 'doctor'],
  ['Analytics', 'analytics'],
] as const;



const pageData: Record<
  string,
  {
    subtitle: string;
    metrics: [string, string, string, IconName][];
    columns: string[];
    rows: string[][];
  }
> = {
  Orders: {
    subtitle: 'Barcha filiallar va mijozlardan kelgan real buyurtmalarni boshqaring.',
    metrics: [
      ['Bugungi buyurtmalar', '18 ta', '+12.5%', 'bag'],
      ['Kutilayotgan', '3 ta', 'Tezkor yetkazish', 'clock'],
      ['Yetkazilmoqda', '5 ta', 'Reja asosida', 'order'],
      ['Bajarilish darajasi', '98.2%', '+1.4%', 'check'],
    ],
    columns: ['Buyurtma kodi', 'Dorixona / Mijoz', 'Holat', 'Filial', 'Summa', 'Status'],
    rows: [
      ['#UM-84219', 'Shifo Farm Dorixonasi', 'Tasdiqlangan', 'Shayxontohur filiali', '5 040 000 soʻm', 'Delivered'],
      ['#UM-84218', 'Kardiomed Filiali', 'Retsept tekshirildi', 'Chilonzor filiali', '3 060 000 soʻm', 'Processing'],
      ['#UM-84217', 'KUmed Central Pharmacy', 'Zaxira toʻldirish', 'Bosh dorixona', '6 720 000 soʻm', 'Processing'],
      ['#UM-84216', 'Grand Pharm Yunusobod', 'Yetkazildi', 'Yunusobod filiali', '1 400 000 soʻm', 'Delivered'],
    ],
  },
  Inventory: {
    subtitle: 'Dori vositalari, qoldiqlar va yangi partiyalarni nazorat qiling.',
    metrics: [
      ['Jami mahsulotlar', '148 ta', 'Barcha omborlarda', 'box'],
      ['Kam qolganlar', '3 ta', 'Zaxira kerak', 'warning'],
      ['Tugaganlar', '0 ta', 'Hammasi mavjud', 'order'],
      ['Ombor qiymati', '480M soʻm', '+8.2%', 'money'],
    ],
    columns: ['Dori nomi', 'Artikul / Kod', 'Kategoriya', 'Mavjud qoldiq', 'Minimal meʼyor', 'Holat'],
    rows: [
      ['Kardiomagnil 75mg', 'KRD-075-100', 'Kardiologiya', '140 dona', '30 dona', 'In stock'],
      ['Amoksiklav 625mg', 'AMX-625-014', 'Antibiotik', '24 dona', '50 dona', 'Low stock'],
      ['Nimesil 100mg', 'NIM-100-030', 'Yalligʻlanishga qarshi', '18 dona', '40 dona', 'Low stock'],
      ['Mezim Forte 10000', 'MZM-010-020', 'Oshqozon-ichak', '220 dona', '60 dona', 'In stock'],
      ['D3 Vitamini 15000', 'VIT-D3-015', 'Vitaminlar', '180 dona', '50 dona', 'In stock'],
    ],
  },
  Customers: {
    subtitle: 'Mijozlar, dorixona hamkorlari va B2B kontraktlar tarixi.',
    metrics: [
      ['Hamkorlar soni', '42 ta', '+4 bu oy', 'users'],
      ['Faol mijozlar', '38 ta', '90.5%', 'check'],
      ['Yangi aʼzolar', '6 ta', '+12%', 'plus'],
      ['Oʻrtacha shartnoma', '24.5M soʻm', '+5.4%', 'money'],
    ],
    columns: ['Hamkor nomi', 'ID raqami', 'Buyurtmalar', 'Oxirgi xarid', 'Umumiy aylanma', 'Status'],
    rows: [
      ['Shifo Farm MCHJ', 'UM-KRD01', '34 ta', 'Bugun', '148 500 000 soʻm', 'Active'],
      ['Kardiomed Filiallar', 'UM-KRD02', '28 ta', 'Kecha', '92 000 000 soʻm', 'Active'],
      ['Grand Pharm Yunusobod', 'UM-KRD03', '19 ta', 'Uch kun oldin', '45 800 000 soʻm', 'Active'],
    ],
  },
  Pharmacies: {
    subtitle: 'Filiallar, 24/7 navbatchi dorixonalar va lokatsiyalar.',
    metrics: [
      ['Barcha filiallar', '4 ta', 'Toshkent shahri', 'store'],
      ['Hozir ochiq', '4 ta', '100% online', 'check'],
      ['Bugungi buyurtmalar', '18 ta', '+8.2%', 'bag'],
      ['Kunlik aylanma', '16.2M soʻm', 'Bugungi tushum', 'money'],
    ],
    columns: ['Dorixona nomi', 'Manzili', 'Mudir / Masʼul', 'Buyurtmalar', 'Reyting', 'Holat'],
    rows: [
      ['KUmed Central Pharmacy 24/7', 'Amir Temur shoh koʻchasi, 108', 'Azimov Rustam', '48 ta', '4.9', 'Open'],
      ['Shifo Farm Dorixonasi', 'Beruniy koʻchasi, 14-uy', 'Qodirov Baxtiyor', '34 ta', '4.8', 'Open'],
      ['Kardiomed Filiali', 'Chilonzor 9-mavze, 2-uy', 'Alimova Shahnoza', '29 ta', '4.9', 'Open'],
      ['Grand Pharm Yunusobod', 'Yunusobod 12-mavze, 4-uy', 'Sobirov Jasur', '22 ta', '4.7', 'Open'],
    ],
  },
  Doctors: {
    subtitle: 'Tibbiy vakillar, shifokorlar va retsept boʻyicha tavsiyalar.',
    metrics: [
      ['Biriktirilgan shifokorlar', '34 ta', '8 ta poliklinika', 'doctor'],
      ['Aloqada', '12 ta', 'Ish vaqtida', 'check'],
      ['Retseptlar soni', '86 ta', 'Bugun', 'users'],
      ['Samaradorlik', '4.9 / 5', 'Yuqori', 'analytics'],
    ],
    columns: ['Shifokor ismi', 'Mutaxassisligi', 'Retseptlar', 'Ish vaqti', 'Reyting', 'Status'],
    rows: [
      ['Dr. Aliyev Jamshid', 'Kardiologiya', '24 ta', '09:00–17:00', '4.9', 'Online'],
      ['Dr. Karimova Nargiza', 'Pediatriya', '18 ta', '08:30–16:30', '4.8', 'Online'],
      ['Dr. Usmonov Sanjar', 'Terapevt', '21 ta', '10:00–18:00', '4.9', 'Online'],
    ],
  },
};

function ManagementPage({
  page,
  notify,
  onNavigate,
  medicinesList = [],
  ordersList = [],
  pharmaciesList = [],
  crmClientsList = [],
  onOpenAddModal = () => {},
  onDeleteRecord = () => {},
  onToggleOrderStatus = () => {},
}: {
  page: string;
  notify: (message: string) => void;
  onNavigate?: (page: string) => void;
  medicinesList?: any[];
  ordersList?: any[];
  pharmaciesList?: any[];
  crmClientsList?: any[];
  onOpenAddModal?: (type: string) => void;
  onDeleteRecord?: (type: string, id: number) => void;
  onToggleOrderStatus?: (order: any) => void;
}) {
  const [filterQuery, setFilterQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Active' | 'Needs attention'>('All');
  const [activeSettingsNav, setActiveSettingsNav] = useState('General information');

  if (page === 'Analytics') {
    return (
      <div className="content-page">
        <section className="stats-grid">
          {(
            [
              ['Net revenue', '$96,240', '+12.5%', 'money'],
              ['Conversion rate', '8.42%', '+1.3%', 'analytics'],
              ['Repeat orders', '64.8%', '+4.2%', 'order'],
              ['Avg. delivery', '31 min', '-6 min', 'clock'],
            ] as [string, string, string, IconName][]
          ).map(([label, value, change, icon], i) => (
            <article key={label}>
              <div className="stat-top">
                <span className={`stat-icon ${['mint', 'blue', 'violet', 'orange'][i]}`}>
                  <Icon name={icon} />
                </span>
                <span className="trend positive">↗ {change}</span>
              </div>
              <p>{label}</p>
              <h2>{value}</h2>
              <small>Compared with previous period</small>
            </article>
          ))}
        </section>
        <section className="analytics-page-grid">
          <article className="panel big-chart">
            <div className="panel-head">
              <div>
                <h2>Performance analytics</h2>
                <p>Orders and revenue over the last 30 days</p>
              </div>
              <button className="secondary-button" onClick={() => notify('Range filtered to 30 days')}>
                Last 30 days
              </button>
            </div>
            <div className="bar-chart">
              {[48, 62, 55, 78, 67, 83, 72, 91, 76, 88, 69, 96].map((height, i) => (
                <span key={i} style={{ height: `${height}%` }}>
                  <i style={{ height: `${Math.max(18, height - 22)}%` }} />
                </span>
              ))}
            </div>
            <div className="bar-labels">
              <span>Week 1</span>
              <span>Week 2</span>
              <span>Week 3</span>
              <span>Week 4</span>
            </div>
          </article>
          <article className="panel">
            <div className="panel-head">
              <div>
                <h2>Top categories</h2>
                <p>By sales volume</p>
              </div>
            </div>
            <div className="rank-list">
              {[
                ['Vitamins & supplements', '32%'],
                ['Prescription medicines', '28%'],
                ['Personal care', '18%'],
                ['First aid', '13%'],
                ['Medical devices', '9%'],
              ].map(([name, value], i) => (
                <div key={name}>
                  <b>{i + 1}</b>
                  <span>
                    {name}
                    <i>
                      <em style={{ width: value }} />
                    </i>
                  </span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </article>
        </section>
      </div>
    );
  }

  if (page === 'Settings') {
    return (
      <section className="settings-layout">
        <aside className="panel settings-nav">
          <strong>Workspace settings</strong>
          {['General information', 'Notifications', 'Team & permissions', 'Billing', 'Security & privacy'].map(
            (x) => (
              <button
                key={x}
                className={activeSettingsNav === x ? 'active' : ''}
                onClick={() => setActiveSettingsNav(x)}
              >
                {x}
                <Icon name="chevron" size={14} />
              </button>
            )
          )}
        </aside>
        <article className="panel settings-form">
          <div className="panel-head">
            <div>
              <h2>{activeSettingsNav}</h2>
              <p>Update your workspace profile and preferences.</p>
            </div>
          </div>
          <div className="logo-upload">
            <span>UF</span>
            <div>
              <strong>Workspace logo</strong>
              <p>PNG or JPG. Maximum 2MB.</p>
              <button onClick={() => notify('Upload logo modal opened')}>Change logo</button>
            </div>
          </div>
          <div className="form-grid">
            <label>
              Workspace name
              <input defaultValue="KUmeFarm Health" />
            </label>
            <label>
              Support email
              <input defaultValue="support@kumefarm.uz" />
            </label>
            <label>
              Contact number
              <input defaultValue="+998 71 200 00 24" />
            </label>
            <label>
              Timezone
              <select defaultValue="Tashkent Time (UTC+5)">
                <option>Eastern Time (UTC-5)</option>
                <option>Central European Time (UTC+1)</option>
                <option>Tashkent Time (UTC+5)</option>
              </select>
            </label>
            <label className="full">
              Business address
              <input defaultValue="45 Park Avenue, New York, NY 10016" />
            </label>
          </div>
          <div className="form-actions">
            <button onClick={() => notify('Changes discarded')}>Cancel</button>
            <button onClick={() => notify('Workspace settings saved')}>Save changes</button>
          </div>
        </article>
      </section>
    );
  }

  let columns: string[] = [];
  let rows: Array<{ id: number; cells: string[]; status: string; raw: any }> = [];

  if (page === 'Orders') {
    columns = ['Buyurtma kodi', 'Dorixona / Mijoz', 'Dorilar', 'Umumiy summa', 'Holat', 'Vaqt'];
    rows = ordersList.map((o, idx) => ({
      id: o.rawId || idx + 1,
      cells: [
        String(o.id || `#UM-${String(idx + 1).padStart(5, '0')}`),
        String(o.customer || 'Shifo Farm Dorixonasi'),
        String(o.items || 'Dori vositalari'),
        String(o.total || '0 soʻm'),
        String(o.status || 'Processing'),
        String(o.time || 'Bugun'),
      ],
      status: String(o.status || 'Processing'),
      raw: o,
    }));
  } else if (page === 'Inventory') {
    columns = ['Dori nomi', 'Dozasi', 'Kategoriya', 'Qoldiq (Soni)', 'Narxi', 'Shtrix-kod', 'Holat'];
    rows = medicinesList.map((m) => ({
      id: m.id,
      cells: [
        m.name,
        m.dose || 'Standart',
        m.category || 'Vitamins',
        `${m.stock || 0} dona`,
        typeof m.price === 'number' ? `${m.price.toLocaleString('uz-UZ')} soʻm` : `${m.price}`,
        m.barcode || '4780001001',
        (m.stock || 0) < 25 ? 'Low stock' : 'In stock',
      ],
      status: (m.stock || 0) < 25 ? 'Low stock' : 'In stock',
      raw: m,
    }));
  } else if (page === 'Pharmacies') {
    columns = ['Dorixona nomi', 'Manzili', 'Telefon raqami', '24/7 Navbatchi', 'Ish tartibi', 'Holat'];
    rows = pharmaciesList.map((p) => ({
      id: p.id,
      cells: [
        p.name,
        p.address,
        p.phone,
        p.is_duty_24_7 ? 'Ha (24/7)' : 'Yoʻq',
        p.working_hours || '08:00 - 22:00',
        p.is_duty_24_7 ? 'Online' : 'Active',
      ],
      status: p.is_duty_24_7 ? 'Active' : 'Open',
      raw: p,
    }));
  } else if (page === 'Customers') {
    columns = ['Hamkor nomi', 'Masʼul shaxs', 'Telefon', 'Shahar', 'Balans', 'Hamkorlik'];
    rows = crmClientsList.map((c) => ({
      id: c.id,
      cells: [c.name, c.director || 'Mudir', c.phone || '-', c.city || 'Toshkent', c.balance || '0 soʻm', c.tier || 'Gold Partner'],
      status: c.tier || 'Active',
      raw: c,
    }));
  } else {
    const data = pageData[page];
    columns = data?.columns || [];
    rows = (data?.rows || []).map((r, idx) => ({ id: idx, cells: r, status: r[r.length - 1], raw: r }));
  }

  const filteredRows = rows.filter((r) => {
    const textMatch = r.cells.some((cell) => cell.toLowerCase().includes(filterQuery.toLowerCase()));
    if (!textMatch) return false;

    if (statusFilter === 'Active') {
      const statusCell = r.status.toLowerCase();
      return statusCell.includes('active') || statusCell.includes('open') || statusCell.includes('online') || statusCell.includes('in stock') || statusCell.includes('delivered');
    }
    if (statusFilter === 'Needs attention') {
      const statusCell = r.status.toLowerCase();
      return statusCell.includes('low') || statusCell.includes('pending') || statusCell.includes('review') || statusCell.includes('maintenance') || statusCell.includes('offline');
    }
    return true;
  });

  const pageSubtitle =
    page === 'Orders'
      ? 'Barcha filiallar va mobil ilovadan kelgan real buyurtmalarni boshqaring.'
      : page === 'Inventory'
      ? 'Dori vositalari, qoldiqlar va yangi partiyalarni nazorat qiling.'
      : page === 'Pharmacies'
      ? 'Filiallar, 24/7 dorixonalar va aloqa maʼlumotlarini boshqaring.'
      : page === 'Customers'
      ? 'B2B hamkorlar va yirik dorixonalar tarmogʻi hisobi.'
      : pageData[page]?.subtitle || '';

  return (
    <div className="content-page">
      <section className="stats-grid">
        {(pageData[page]?.metrics || [
          ['Jami yozuvlar', `${filteredRows.length}`, '+12%', 'box'],
          ['Faol holatda', `${filteredRows.length}`, '100%', 'check'],
          ['Yangilangan', 'Bugun', 'Jonli', 'clock'],
          ['Tarmoq holati', 'Online', 'Real-time', 'bag'],
        ]).map(([label, value, change, icon], i) => (
          <article key={label}>
            <div className="stat-top">
              <span className={`stat-icon ${['mint', 'blue', 'violet', 'orange'][i]}`}>
                <Icon name={icon as IconName} />
              </span>
              <span className={`trend ${i === 1 && page === 'Inventory' ? 'neutral' : 'positive'}`}>
                {change}
              </span>
            </div>
            <p>{label}</p>
            <h2>{value}</h2>
            <small>Updated just now</small>
          </article>
        ))}
      </section>
      <article className="panel management-table">
        <div className="panel-head">
          <div>
            <h2>{page} directory</h2>
            <p>{pageSubtitle}</p>
          </div>
          <div className="table-actions">
            <button onClick={() => notify(`${page} roʻyxati eksport qilindi`)}>
              <Icon name="download" size={15} /> Export
            </button>
            <button
              onClick={() => {
                const type = page === 'Orders' ? 'orders' : page === 'Inventory' ? 'medicines' : page === 'Pharmacies' ? 'pharmacies' : 'crm';
                onOpenAddModal(type);
              }}
            >
              <Icon name="plus" size={15} /> Add new
            </button>
          </div>
        </div>
        <div className="table-filters">
          <label>
            <Icon name="search" size={16} />
            <input
              placeholder={`Search ${page.toLowerCase()}...`}
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
            />
          </label>
          {(['All', 'Active', 'Needs attention'] as const).map((x) => (
            <button
              key={x}
              className={statusFilter === x ? 'active' : ''}
              onClick={() => setStatusFilter(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {columns.map((c) => (
                  <th key={c}>{c}</th>
                ))}
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row, i) => (
                <tr key={row.id || i}>
                  {row.cells.map((cell, j) => (
                    <td key={j}>
                      {j === 0 ? (
                        <div className="entity-cell">
                          <span>
                            {String(cell || '')
                              .split(' ')
                              .filter(Boolean)
                              .map((x) => x[0])
                              .slice(0, 2)
                              .join('')
                              .toUpperCase()}
                          </span>
                          <strong>{cell}</strong>
                        </div>
                      ) : j === row.cells.length - 1 ? (
                        <span
                          className={`status ${String(cell || '').toLowerCase().replaceAll(' ', '-')}`}
                          style={page === 'Orders' ? { cursor: 'pointer' } : {}}
                          onClick={() => page === 'Orders' && onToggleOrderStatus(row.raw)}
                          title={page === 'Orders' ? "Holatni almashtirish uchun bosing" : ''}
                        >
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {page === 'Orders' && (
                        <button
                          className="row-button"
                          onClick={() => onToggleOrderStatus(row.raw)}
                          title="Holatni almashtirish"
                        >
                          <Icon name="check" size={14} />
                        </button>
                      )}
                      <button
                        className="row-button"
                        onClick={() => {
                          const type = page === 'Orders' ? 'orders' : page === 'Inventory' ? 'medicines' : page === 'Pharmacies' ? 'pharmacies' : 'crm';
                          onDeleteRecord(type, row.id);
                        }}
                        title="Oʻchirish (Delete)"
                        style={{ color: '#ef4444' }}
                      >
                        ×
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pagination">
          <span>
            Showing 1–{filteredRows.length} of {rows.length} results
          </span>
          <div>
            <button onClick={() => notify('Previous page')}>Previous</button>
            <button className="active">1</button>
            <button onClick={() => notify('Page 2')}>2</button>
            <button onClick={() => notify('Page 3')}>3</button>
            <button onClick={() => notify('Next page')}>Next</button>
          </div>
        </div>
      </article>
    </div>
  );
}

interface DashboardProps {
  stats?: any;
  medicines?: any[];
  orders?: any[];
  pharmacies?: any[];
  crmClients?: any[];
  notifications?: any[];
  currentUser?: {
    name?: string;
    email?: string;
    role?: string;
  };
}

export default function Dashboard(props: DashboardProps) {
  const [active, setActive] = useState('Overview');
  const [range, setRange] = useState('7 days');
  const [query, setQuery] = useState('');
  const [noticeOpen, setNoticeOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [ordersList, setOrdersList] = useState(() => {
    if (props.orders && props.orders.length > 0) {
      return props.orders.map((o: any, idx: number) => ({
        rawId: o.id,
        id: `#UM-${String(o.id).padStart(5, '0')}`,
        customer: o.pharmacy_name || 'Central Pharmacy',
        initials: (o.pharmacy_name || 'CP').slice(0, 2).toUpperCase(),
        items: Array.isArray(o.items) ? (o.items.map((i: any) => `${i.name || i.medicine_name} (x${i.qty || 1})`).join(', ')) : (typeof o.items === 'string' ? o.items : 'Dori vositasi'),
        total: typeof o.total_amount === 'number' ? `${o.total_amount.toLocaleString('uz-UZ')} soʻm` : `${o.total_amount || 0} soʻm`,
        status: o.status === 'delivered' ? 'Delivered' : o.status === 'processing' ? 'Processing' : 'Pending Rx',
        time: o.created_at ? new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Bugun',
        color: (['mint', 'blue', 'violet', 'orange'] as const)[idx % 4],
      }));
    }
    return [];
  });

  const [medicinesList, setMedicinesList] = useState<any[]>(() => props.medicines || []);
  const [pharmaciesList, setPharmaciesList] = useState<any[]>(() => props.pharmacies || []);
  const [crmClientsList, setCrmClientsList] = useState<any[]>(() => props.crmClients || []);

  const [liveNotifications, setLiveNotifications] = useState<any[]>(() => {
    if (props.notifications && props.notifications.length > 0) {
      return props.notifications.map((n: any) => ({
        id: n.id,
        title: n.title,
        message: n.message,
        tone: n.type === 'warning' ? 'orange' : 'mint',
        type: n.type || 'order',
      }));
    }
    return [];
  });

  const [isNewOrderModalOpen, setIsNewOrderModalOpen] = useState(false);
  const [newOrderForm, setNewOrderForm] = useState({
    pharmacy: 'KUmed Central Pharmacy 24/7',
    medicine: 'Kardiomagnil 75mg',
    qty: 2,
    amount: 84000,
    notes: 'Admin paneli orqali buyurtma berildi',
  });

  const [isNewMedicineModalOpen, setIsNewMedicineModalOpen] = useState(false);
  const [newMedicineForm, setNewMedicineForm] = useState({
    name: '',
    dose: '75 mg · 30 tabletka',
    price: 45000,
    stock: 120,
    category: 'Kardiologiya',
    barcode: '4780001009',
  });

  const [isNewPharmacyModalOpen, setIsNewPharmacyModalOpen] = useState(false);
  const [newPharmacyForm, setNewPharmacyForm] = useState({
    name: '',
    address: 'Toshkent shahri, Mirobod tumani',
    phone: '+998 71 200 00 24',
    working_hours: '24/7 Kechayu-kunduz',
    is_duty_24_7: true,
  });

  const [isNewCrmModalOpen, setIsNewCrmModalOpen] = useState(false);
  const [newCrmForm, setNewCrmForm] = useState({
    name: '',
    director: '',
    phone: '+998 71 200 00 24',
    city: 'Toshkent shahri',
    balance: '25 000 000 soʻm',
    tier: 'Gold Partner',
  });

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2500);
  };

  const handleOpenAddModal = (type: string) => {
    if (type === 'orders') setIsNewOrderModalOpen(true);
    else if (type === 'medicines') setIsNewMedicineModalOpen(true);
    else if (type === 'pharmacies') setIsNewPharmacyModalOpen(true);
    else if (type === 'crm') setIsNewCrmModalOpen(true);
    else setIsNewOrderModalOpen(true);
  };

  const handleCreateMedicine = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/medicines', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(newMedicineForm),
      });
      const data = await res.json();
      const created = data.data || { ...newMedicineForm, id: Date.now() };
      setMedicinesList((prev) => [created, ...prev]);
      notify(`Yangi dori vositasi bazaga qoʻshildi: ${newMedicineForm.name}`);
      setIsNewMedicineModalOpen(false);
      setNewMedicineForm({ name: '', dose: '75 mg · 30 tabletka', price: 45000, stock: 120, category: 'Kardiologiya', barcode: '4780001009' });
    } catch (_) {
      setMedicinesList((prev) => [{ ...newMedicineForm, id: Date.now() }, ...prev]);
      notify(`Dori vositasi qoʻshildi: ${newMedicineForm.name}`);
      setIsNewMedicineModalOpen(false);
    }
  };

  const handleCreatePharmacy = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/pharmacies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(newPharmacyForm),
      });
      const data = await res.json();
      const created = data.data || { ...newPharmacyForm, id: Date.now() };
      setPharmaciesList((prev) => [created, ...prev]);
      notify(`Yangi dorixona filiali saqlandi: ${newPharmacyForm.name}`);
      setIsNewPharmacyModalOpen(false);
      setNewPharmacyForm({ name: '', address: 'Toshkent shahri, Mirobod tumani', phone: '+998 71 200 00 24', working_hours: '24/7 Kechayu-kunduz', is_duty_24_7: true });
    } catch (_) {
      setPharmaciesList((prev) => [{ ...newPharmacyForm, id: Date.now() }, ...prev]);
      notify(`Dorixona filiali saqlandi: ${newPharmacyForm.name}`);
      setIsNewPharmacyModalOpen(false);
    }
  };

  const handleCreateCrm = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/admin/crm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(newCrmForm),
      });
      const data = await res.json();
      const created = data.data || { ...newCrmForm, id: Date.now() };
      setCrmClientsList((prev) => [created, ...prev]);
      notify(`Yangi hamkor mijoz qoʻshildi: ${newCrmForm.name}`);
      setIsNewCrmModalOpen(false);
      setNewCrmForm({ name: '', director: '', phone: '+998 71 200 00 24', city: 'Toshkent shahri', balance: '25 000 000 soʻm', tier: 'Gold Partner' });
    } catch (_) {
      setCrmClientsList((prev) => [{ ...newCrmForm, id: Date.now() }, ...prev]);
      notify(`Yangi hamkor mijoz qoʻshildi: ${newCrmForm.name}`);
      setIsNewCrmModalOpen(false);
    }
  };

  const handleDeleteRecord = async (type: string, id: number) => {
    if (!window.confirm("Haqiqatan ham ushbu yozuvni bazadan oʻchirmoqchimisiz?")) return;
    notify("Oʻchirilmoqda...");

    if (type === 'orders') {
      setOrdersList((prev) => prev.filter((o) => o.rawId !== id && o.id !== `#UM-${String(id).padStart(5, '0')}`));
      try { await fetch(`/api/v1/orders/${id}`, { method: 'DELETE' }); } catch (_) {}
      notify("Buyurtma oʻchirildi");
    } else if (type === 'medicines') {
      setMedicinesList((prev) => prev.filter((m) => m.id !== id));
      try { await fetch(`/api/v1/medicines/${id}`, { method: 'DELETE' }); } catch (_) {}
      notify("Dori vositasi oʻchirildi");
    } else if (type === 'pharmacies') {
      setPharmaciesList((prev) => prev.filter((p) => p.id !== id));
      try { await fetch(`/api/v1/pharmacies/${id}`, { method: 'DELETE' }); } catch (_) {}
      notify("Dorixona oʻchirildi");
    } else if (type === 'crm') {
      setCrmClientsList((prev) => prev.filter((c) => c.id !== id));
      try { await fetch(`/admin/crm/${id}`, { method: 'DELETE' }); } catch (_) {}
      notify("Hamkor oʻchirildi");
    }
  };

  // Background real-time polling to sync with Mobile App
  useEffect(() => {
    let lastKnownOrderId = 0;
    const interval = window.setInterval(async () => {
      try {
        const res = await fetch('/api/v1/realtime/status');
        if (res.ok) {
          const json = await res.json();
          if (json.latest_order) {
            const rawId = json.latest_order.raw_id || 0;
            if (lastKnownOrderId > 0 && rawId > lastKnownOrderId) {
              notify(`Yangi buyurtma kelib tushdi: #${json.latest_order.id}!`);
              setOrdersList((prev) => [
                {
                  rawId: rawId,
                  id: `#${json.latest_order.id}`,
                  customer: json.latest_order.pharmacy,
                  initials: (json.latest_order.pharmacy || 'CP').slice(0, 2).toUpperCase(),
                  items: json.latest_order.items_preview || 'Yangi buyurtma',
                  total: json.latest_order.total_amount,
                  status: 'Processing',
                  time: 'Hozirgina',
                  color: 'mint',
                },
                ...prev,
              ]);
            }
            lastKnownOrderId = rawId;
          }

          if (json.recent_notifications && json.recent_notifications.length > 0) {
            setLiveNotifications(
              json.recent_notifications.map((n: any) => ({
                id: n.id,
                title: n.title,
                message: n.message,
                tone: n.type === 'alert' ? 'orange' : 'mint',
                type: n.type === 'alert' ? 'warning' : 'order',
              }))
            );
          }
        }
      } catch (_) {}
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  const handleToggleStatus = async (order: any) => {
    const nextStatus = order.status === 'Delivered' ? 'Processing' : 'Delivered';
    const backendStatus = nextStatus.toLowerCase();
    notify(`Buyurtma holati yangilanmoqda: ${nextStatus}...`);

    setOrdersList((prev) =>
      prev.map((o) => (o.id === order.id ? { ...o, status: nextStatus } : o))
    );

    try {
      if (order.rawId > 0) {
        await fetch(`/api/v1/orders/${order.rawId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ status: backendStatus }),
        });
        notify(`Buyurtma ${order.id} "${nextStatus}" ga o'zgartirildi va mobil ilovaga yuborildi!`);
      }
    } catch (_) {}
  };

  const handleCreateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          pharmacy_name: newOrderForm.pharmacy,
          total_amount: Number(newOrderForm.amount),
          items: [{ name: newOrderForm.medicine, qty: Number(newOrderForm.qty), price: Number(newOrderForm.amount) }],
          notes: newOrderForm.notes,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        notify(`Buyurtma yaratildi: #UM-${String(data.data.id).padStart(5, '0')}`);
        setOrdersList((prev) => [
          {
            rawId: data.data.id,
            id: `#UM-${String(data.data.id).padStart(5, '0')}`,
            customer: data.data.pharmacy_name || newOrderForm.pharmacy,
            initials: (data.data.pharmacy_name || 'CP').slice(0, 2).toUpperCase(),
            items: `${newOrderForm.medicine} (${newOrderForm.qty} dona)`,
            total: `${Number(newOrderForm.amount).toLocaleString('uz-UZ')} soʻm`,
            status: 'Processing',
            time: 'Hozirgina',
            color: 'mint',
          },
          ...prev,
        ]);
        setIsNewOrderModalOpen(false);
      }
    } catch (_) {
      notify('Buyurtma saqlandi');
      setIsNewOrderModalOpen(false);
    }
  };

  const filteredOrders = useMemo(
    () =>
      ordersList.filter((o) =>
        `${o.id} ${o.customer}`.toLowerCase().includes(query.toLowerCase())
      ),
    [ordersList, query]
  );

  return (
    <div className="admin-shell">
      <Head title={`${active} - KUmeFarm Admin Dashboard`} />

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">
            <i />
            <i />
          </span>
          <strong>KUmed</strong>
          <b>Farm</b>
        </div>
        <div className="workspace" onClick={() => notify('Workspace: KUmeFarm Health')}>
          <span>KF</span>
          <div>
            <small>Workspace</small>
            <strong>KUmeFarm Health</strong>
          </div>
          <Icon name="chevron" size={15} />
        </div>
        <nav>
          <small className="nav-label">Workspace</small>
          {nav.map(([label, icon]) => (
            <button
              key={label}
              className={active === label ? 'active' : ''}
              onClick={() => setActive(label)}
            >
              <Icon name={icon} />
              <span>{label}</span>
              {label === 'Orders' && <b>12</b>}
            </button>
          ))}
          <small className="nav-label second">Manage</small>
          <button
            onClick={() => setActive('Settings')}
            className={active === 'Settings' ? 'active' : ''}
          >
            <Icon name="settings" />
            <span>Settings</span>
          </button>
        </nav>
        <div className="support-card">
          <span>
            <Icon name="doctor" size={21} />
          </span>
          <strong>Need assistance?</strong>
          <p>Our support team is here for you.</p>
          <button onClick={() => notify('Support request started')}>Contact support</button>
        </div>
        <div className="admin-profile" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span>{props.currentUser?.name?.slice(0, 2).toUpperCase() || 'AK'}</span>
            <div>
              <strong>{props.currentUser?.name || 'Alex Kim'}</strong>
              <small>{props.currentUser?.role || 'Super Admin'}</small>
            </div>
          </div>
          <button
            onClick={() => router.post('/logout')}
            title="Tizimdan chiqish (Log out)"
            style={{
              background: '#fee2e2',
              color: '#ef4444',
              border: 'none',
              padding: '6px 10px',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: 700,
            }}
          >
            Chiqish
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="topbar">
          <label className="global-search">
            <Icon name="search" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search orders, products, customers..."
            />
            <kbd>⌘ K</kbd>
          </label>
          <div className="top-actions">
            <Link
              href="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '8px 14px',
                borderRadius: '10px',
                background: 'var(--mint-100)',
                color: 'var(--emerald)',
                textDecoration: 'none',
                fontSize: '12px',
                fontWeight: 700,
              }}
            >
              <Icon name="store" size={16} /> Mijoz portali
            </Link>
            <button
              className="icon-button"
              onClick={() => setNoticeOpen(!noticeOpen)}
              title="Notifications"
            >
              <Icon name="bell" />
              <i />
            </button>
            <button className="primary-action" onClick={() => setIsNewOrderModalOpen(true)}>
              <Icon name="plus" size={17} /> New order
            </button>
          </div>
          {noticeOpen && (
            <div className="notice-popover">
              <div>
                <strong>Notifications</strong>
                <button onClick={() => setNoticeOpen(false)}>×</button>
              </div>
              {liveNotifications.map((notif) => (
                <p key={notif.id}>
                  <span className={notif.tone}>
                    <Icon name={notif.type} size={17} />
                  </span>
                  <b>{notif.title}</b>
                  <small>{notif.message}</small>
                </p>
              ))}
            </div>
          )}
        </header>

        <main>
          <section className="page-heading">
            <div>
              <p>Monday, June 24</p>
              <h1>{active}</h1>
              <span>
                {pageData[active]?.subtitle ||
                  (active === 'Settings'
                    ? 'Manage your workspace, team, and account preferences.'
                    : active === 'Analytics'
                    ? 'Explore performance trends across your pharmacy network.'
                    : 'Here’s what’s happening across your pharmacy network today.')}
              </span>
            </div>
            <div>
              <button
                className="secondary-button"
                onClick={() => notify('Report exported successfully')}
              >
                <Icon name="download" size={16} /> Export report
              </button>
              <button
                className="date-button"
                onClick={() => notify('Date range selector opened')}
              >
                <Icon name="clock" size={16} /> Jun 18 – Jun 24 <Icon name="chevron" size={14} />
              </button>
            </div>
          </section>

          {active === 'Overview' ? (
            <>
              <section className="stats-grid">
                <article>
                  <div className="stat-top">
                    <span className="stat-icon mint">
                      <Icon name="money" />
                    </span>
                    <span className="trend positive">↗ 12.5%</span>
                  </div>
                  <p>Umumiy tushum</p>
                  <h2>{props.stats?.total_sales || '16 220 000 soʻm'}</h2>
                  <small>Oʻtgan davrga nisbatan oʻsish</small>
                </article>
                <article>
                  <div className="stat-top">
                    <span className="stat-icon blue">
                      <Icon name="bag" />
                    </span>
                    <span className="trend positive">↗ 8.2%</span>
                  </div>
                  <p>Jami buyurtmalar</p>
                  <h2>{props.stats?.total_orders || ordersList.length} ta</h2>
                  <small>Barcha filiallar boʻyicha</small>
                </article>
                <article>
                  <div className="stat-top">
                    <span className="stat-icon violet">
                      <Icon name="users" />
                    </span>
                    <span className="trend positive">↗ 5.7%</span>
                  </div>
                  <p>Hamkor dorixonalar</p>
                  <h2>{crmClientsList.length || 42} ta</h2>
                  <small>Faol shartnomalar</small>
                </article>
                <article>
                  <div className="stat-top">
                    <span className="stat-icon orange">
                      <Icon name="store" />
                    </span>
                    <span className="trend neutral">100% online</span>
                  </div>
                  <p>Dorixona filiallari</p>
                  <h2>
                    {pharmaciesList.length || 4} <em>filial</em>
                  </h2>
                  <small>24/7 navbatchi dorixonalar</small>
                </article>
              </section>

              <section className="analytics-grid">
                <article className="panel revenue-panel">
                  <div className="panel-head">
                    <div>
                      <h2>Aylanma va moliyaviy hisobot</h2>
                      <p>Barcha filiallar boʻyicha umumiy va sof tushum</p>
                    </div>
                    <div className="range-tabs">
                      {['7 days', '30 days', '12 months'].map((item) => (
                        <button
                          key={item}
                          onClick={() => setRange(item)}
                          className={range === item ? 'active' : ''}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="chart-metrics">
                    <div>
                      <span>Umumiy aylanma</span>
                      <strong>{props.stats?.total_sales || '16 220 000 soʻm'}</strong>
                    </div>
                    <div>
                      <span>Sof daromad</span>
                      <strong>12 450 000 soʻm</strong>
                    </div>
                    <div className="legend">
                      <i /> This period <i /> Previous period
                    </div>
                  </div>
                  <div className="chart">
                    <div className="y-axis">
                      <span>$30k</span>
                      <span>$20k</span>
                      <span>$10k</span>
                      <span>$0</span>
                    </div>
                    <svg viewBox="0 0 700 190" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#19a681" stopOpacity=".22" />
                          <stop offset="1" stopColor="#19a681" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        className="grid-line"
                        d="M0 15H700M0 70H700M0 125H700M0 180H700"
                      />
                      <path
                        className="previous"
                        d="M0 145 C65 132 90 142 130 119 S215 118 265 97 S345 105 395 74 S490 92 535 58 S620 72 700 37"
                      />
                      <path
                        className="area"
                        d="M0 156 C60 147 90 129 135 138 S218 98 267 111 S350 74 402 84 S491 54 543 64 S625 32 700 46 L700 190 L0 190Z"
                      />
                      <path
                        className="current"
                        d="M0 156 C60 147 90 129 135 138 S218 98 267 111 S350 74 402 84 S491 54 543 64 S625 32 700 46"
                      />
                      <circle cx="543" cy="64" r="5" />
                    </svg>
                    <div className="x-axis">
                      <span>Jun 18</span>
                      <span>Jun 19</span>
                      <span>Jun 20</span>
                      <span>Jun 21</span>
                      <span>Jun 22</span>
                      <span>Jun 23</span>
                      <span>Jun 24</span>
                    </div>
                  </div>
                </article>

                <article className="panel fulfillment">
                  <div className="panel-head">
                    <div>
                      <h2>Order fulfillment</h2>
                      <p>Today’s delivery progress</p>
                    </div>
                    <button onClick={() => notify('Fulfillment options')}>•••</button>
                  </div>
                  <div className="donut">
                    <div>
                      <strong>118</strong>
                      <span>Total orders</span>
                    </div>
                  </div>
                  <div className="fulfillment-list">
                    <p>
                      <span>
                        <i className="green" />
                        Delivered
                      </span>
                      <strong>
                        72 <small>61%</small>
                      </strong>
                    </p>
                    <p>
                      <span>
                        <i className="blue" />
                        In transit
                      </span>
                      <strong>
                        28 <small>24%</small>
                      </strong>
                    </p>
                    <p>
                      <span>
                        <i className="orange" />
                        Processing
                      </span>
                      <strong>
                        14 <small>12%</small>
                      </strong>
                    </p>
                    <p>
                      <span>
                        <i className="gray" />
                        Cancelled
                      </span>
                      <strong>
                        4 <small>3%</small>
                      </strong>
                    </p>
                  </div>
                  <button
                    className="text-action"
                    onClick={() => setActive('Orders')}
                  >
                    View delivery details <Icon name="arrow" size={16} />
                  </button>
                </article>
              </section>

              <section className="bottom-grid">
                <article className="panel orders-panel">
                  <div className="panel-head">
                    <div>
                      <h2>Recent orders</h2>
                      <p>Live order activity from all locations</p>
                    </div>
                    <button
                      className="text-action"
                      onClick={() => setActive('Orders')}
                    >
                      View all orders <Icon name="arrow" size={16} />
                    </button>
                  </div>
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Items</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Time</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        {filteredOrders.map((order) => (
                          <tr key={order.id}>
                            <td>
                              <strong>{order.id}</strong>
                            </td>
                            <td>
                              <div className="customer">
                                <span className={order.color}>{order.initials}</span>
                                <strong>{order.customer}</strong>
                              </div>
                            </td>
                            <td>{order.items}</td>
                            <td>
                              <strong>{order.total}</strong>
                            </td>
                            <td>
                              <span
                                className={`status ${order.status.toLowerCase().replace(' ', '-')}`}
                                style={{ cursor: 'pointer' }}
                                onClick={() => handleToggleStatus(order)}
                                title="Holatni almashtirish uchun bosing"
                              >
                                {order.status}
                              </span>
                            </td>
                            <td>{order.time}</td>
                            <td>
                              <button
                                className="row-button"
                                onClick={() => handleToggleStatus(order)}
                                title="Holatni almashtirish va mobilga yuborish"
                              >
                                <Icon name="chevron" size={14} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>

                <aside className="panel stock-panel">
                  <div className="panel-head">
                    <div>
                      <h2>Kam qolgan dorilar</h2>
                      <p>Zaxirani toʻldirish tavsiya etiladi</p>
                    </div>
                    <span className="alert-count">{medicinesList.filter((m) => (m.stock || 0) < 30).length}</span>
                  </div>
                  <div className="stock-list">
                    {medicinesList.filter((m) => (m.stock || 0) < 30).length === 0 ? (
                      <div style={{ padding: '24px 16px', textAlign: 'center', color: 'var(--muted)', fontSize: 13 }}>
                        Barcha dori vositalari yetarli miqdorda mavjud.
                      </div>
                    ) : (
                      medicinesList
                        .filter((m) => (m.stock || 0) < 30)
                        .slice(0, 5)
                        .map((item) => (
                          <div className="stock-item" key={item.id}>
                            <span className="product-thumb orange">Rx</span>
                            <div>
                              <strong>{item.name}</strong>
                              <small>{item.dose || item.barcode || 'Standart'}</small>
                              <p>
                                <i style={{ width: `${Math.min(100, (item.stock || 0) * 3)}%` }} />
                                <span>{item.stock || 0} dona qoldi</span>
                              </p>
                            </div>
                            <button
                              onClick={() => notify(`Dori tafsilotlari: ${item.name}`)}
                            >
                              <Icon name="chevron" size={14} />
                            </button>
                          </div>
                        ))
                    )}
                  </div>
                  <button
                    className="restock-button"
                    onClick={() => setActive('Inventory')}
                  >
                    Manage inventory <Icon name="arrow" size={16} />
                  </button>
                </aside>
              </section>
            </>
          ) : (
            <ManagementPage
              page={active}
              notify={notify}
              onNavigate={(page) => setActive(page)}
              medicinesList={medicinesList}
              ordersList={ordersList}
              pharmaciesList={pharmaciesList}
              crmClientsList={crmClientsList}
              onOpenAddModal={handleOpenAddModal}
              onDeleteRecord={handleDeleteRecord}
              onToggleOrderStatus={handleToggleStatus}
            />
          )}
        </main>
      </div>

      {isNewOrderModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setIsNewOrderModalOpen(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px 28px',
              maxWidth: '480px',
              width: '90%',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                Yangi buyurtma rasmiylashtirish
              </h2>
              <button
                onClick={() => setIsNewOrderModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateOrder} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Dorixona / Filial nomi
                </label>
                <input
                  type="text"
                  required
                  value={newOrderForm.pharmacy}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, pharmacy: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Dori vositasi
                </label>
                <input
                  type="text"
                  required
                  value={newOrderForm.medicine}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, medicine: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Miqdori (dona)
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newOrderForm.qty}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, qty: Number(e.target.value) })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Summa (soʻm)
                  </label>
                  <input
                    type="number"
                    min="1000"
                    step="1000"
                    required
                    value={newOrderForm.amount}
                    onChange={(e) => setNewOrderForm({ ...newOrderForm, amount: Number(e.target.value) })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Qoʻshimcha izoh
                </label>
                <input
                  type="text"
                  value={newOrderForm.notes}
                  onChange={(e) => setNewOrderForm({ ...newOrderForm, notes: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsNewOrderModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#047857',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Yaratish va Mobilga yuborish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isNewMedicineModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setIsNewMedicineModalOpen(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px 28px',
              maxWidth: '480px',
              width: '90%',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                Yangi dori vositasi qoʻshish
              </h2>
              <button
                onClick={() => setIsNewMedicineModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateMedicine} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Dori nomi
                </label>
                <input
                  type="text"
                  required
                  placeholder="masalan, Kardiomagnil"
                  value={newMedicineForm.name}
                  onChange={(e) => setNewMedicineForm({ ...newMedicineForm, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Dozasi / Qadoq
                  </label>
                  <input
                    type="text"
                    required
                    value={newMedicineForm.dose}
                    onChange={(e) => setNewMedicineForm({ ...newMedicineForm, dose: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Kategoriya
                  </label>
                  <select
                    value={newMedicineForm.category}
                    onChange={(e) => setNewMedicineForm({ ...newMedicineForm, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  >
                    <option value="Kardiologiya">Kardiologiya</option>
                    <option value="Antibiotik">Antibiotik</option>
                    <option value="Oshqozon-ichak">Oshqozon-ichak</option>
                    <option value="Ogʻriq qoldiruvchi">Ogʻriq qoldiruvchi</option>
                    <option value="Vitaminlar">Vitaminlar</option>
                    <option value="Yalligʻlanishga qarshi">Yalligʻlanishga qarshi</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Narxi (soʻm)
                  </label>
                  <input
                    type="number"
                    min="1000"
                    step="500"
                    required
                    value={newMedicineForm.price}
                    onChange={(e) => setNewMedicineForm({ ...newMedicineForm, price: Number(e.target.value) })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Ombordagi qoldiq (dona)
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newMedicineForm.stock}
                    onChange={(e) => setNewMedicineForm({ ...newMedicineForm, stock: Number(e.target.value) })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Shtrix-kod (Barcode)
                </label>
                <input
                  type="text"
                  value={newMedicineForm.barcode}
                  onChange={(e) => setNewMedicineForm({ ...newMedicineForm, barcode: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsNewMedicineModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#047857',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isNewPharmacyModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setIsNewPharmacyModalOpen(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px 28px',
              maxWidth: '480px',
              width: '90%',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                Yangi dorixona filiali qoʻshish
              </h2>
              <button
                onClick={() => setIsNewPharmacyModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreatePharmacy} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Filial nomi
                </label>
                <input
                  type="text"
                  required
                  placeholder="masalan, Grand Pharm Yunusobod"
                  value={newPharmacyForm.name}
                  onChange={(e) => setNewPharmacyForm({ ...newPharmacyForm, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Manzili
                </label>
                <input
                  type="text"
                  required
                  value={newPharmacyForm.address}
                  onChange={(e) => setNewPharmacyForm({ ...newPharmacyForm, address: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Telefon raqami
                  </label>
                  <input
                    type="text"
                    required
                    value={newPharmacyForm.phone}
                    onChange={(e) => setNewPharmacyForm({ ...newPharmacyForm, phone: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Ish tartibi
                  </label>
                  <input
                    type="text"
                    required
                    value={newPharmacyForm.working_hours}
                    onChange={(e) => setNewPharmacyForm({ ...newPharmacyForm, working_hours: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={newPharmacyForm.is_duty_24_7}
                  onChange={(e) => setNewPharmacyForm({ ...newPharmacyForm, is_duty_24_7: e.target.checked })}
                />
                <strong>24/7 Kechayu-kunduz navbatchi filial</strong>
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsNewPharmacyModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#047857',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Filialni saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isNewCrmModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
          }}
          onClick={() => setIsNewCrmModalOpen(false)}
        >
          <div
            style={{
              background: '#ffffff',
              borderRadius: '20px',
              padding: '24px 28px',
              maxWidth: '480px',
              width: '90%',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                Yangi CRM hamkor qoʻshish
              </h2>
              <button
                onClick={() => setIsNewCrmModalOpen(false)}
                style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleCreateCrm} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                  Hamkor / Dorixona tarmogʻi nomi
                </label>
                <input
                  type="text"
                  required
                  placeholder="masalan, Shifo Farm MCHJ"
                  value={newCrmForm.name}
                  onChange={(e) => setNewCrmForm({ ...newCrmForm, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Masʼul shaxs / Mudir
                  </label>
                  <input
                    type="text"
                    required
                    value={newCrmForm.director}
                    onChange={(e) => setNewCrmForm({ ...newCrmForm, director: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Telefon raqami
                  </label>
                  <input
                    type="text"
                    required
                    value={newCrmForm.phone}
                    onChange={(e) => setNewCrmForm({ ...newCrmForm, phone: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Shahar / Hudud
                  </label>
                  <input
                    type="text"
                    value={newCrmForm.city}
                    onChange={(e) => setNewCrmForm({ ...newCrmForm, city: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#475569', marginBottom: '4px' }}>
                    Hamkorlik darajasi
                  </label>
                  <select
                    value={newCrmForm.tier}
                    onChange={(e) => setNewCrmForm({ ...newCrmForm, tier: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px' }}
                  >
                    <option value="Platinum VIP">Platinum VIP</option>
                    <option value="Gold Partner">Gold Partner</option>
                    <option value="Silver Partner">Silver Partner</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={() => setIsNewCrmModalOpen(false)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#f8fafc',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  type="submit"
                  style={{
                    padding: '8px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#047857',
                    color: '#ffffff',
                    cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: 600,
                  }}
                >
                  Hamkorni saqlash
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast">
          <span>
            <Icon name="check" size={16} />
          </span>
          {toast}
          <i />
        </div>
      )}
    </div>
  );
}
