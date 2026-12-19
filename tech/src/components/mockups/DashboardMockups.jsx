import {
  Check,
  AlertTriangle,
  Receipt,
  Calendar,
  CarFront,
  ShieldCheck,
  Smartphone,
  FileText,
} from 'lucide-react';

export function StatusChip({ status }) {
  const map = {
    Available: 'bg-[#EAF7EE] text-[#15803D]',
    Reserved: 'bg-[#FEF4E6] text-[#B45309]',
    Sold: 'bg-[#EBF0FE] text-[#1D4ED8]',
    'In transit': 'bg-[#F2ECFD] text-[#6D28D9]',
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${
        map[status] || map.Available
      }`}
    >
      {status}
    </span>
  );
}

export function DealershipScreen({ activeKey }) {
  switch (activeKey) {
    case 'inventory':
      return (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-base font-display font-bold text-[#0F1724]">
                Vehicle Inventory
              </h4>
              <p className="text-xs text-[#5F6878]">Live stock synced for the whole team</p>
            </div>
            <div className="flex items-center gap-1.5 tnum text-[11px] font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-[#EAF7EE] text-[#15803D]">
                20 Available
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#FEF4E6] text-[#B45309]">
                4 Reserved
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#EBF0FE] text-[#1D4ED8]">
                6 Sold
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-[#E6E8EC] overflow-hidden bg-white">
            <div className="grid grid-cols-12 gap-2 px-3.5 py-2 bg-[#F5F6F8] text-[10px] font-semibold uppercase tracking-wider text-[#5F6878]">
              <span className="col-span-5">Vehicle</span>
              <span className="col-span-2">Bought</span>
              <span className="col-span-2">Days</span>
              <span className="col-span-3 text-right">Status</span>
            </div>
            {[
              { car: '2021 Toyota Camry SE', cost: '$14,200', days: '12d', status: 'Available', img: '/images/listing-1.jpg' },
              { car: '2020 Honda CR-V EX', cost: '$16,800', days: '8d', status: 'Reserved', img: '/images/listing-2.jpg' },
              { car: '2022 Nissan Rogue SV', cost: '$18,500', days: '—', status: 'In transit', img: '/images/listing-3.jpg' },
              { car: '2019 Mazda CX-5 GT', cost: '$15,100', days: '19d', status: 'Sold', img: '/images/listing-2.jpg' },
            ].map((row) => (
              <div
                key={row.car}
                className="grid grid-cols-12 gap-2 items-center px-3.5 py-2.5 border-t border-[#E6E8EC] text-xs tnum"
              >
                <span className="col-span-5 flex items-center gap-2.5 min-w-0">
                  <img
                    src={row.img}
                    alt=""
                    className="w-9 h-7 rounded object-cover shrink-0 bg-[#F5F6F8]"
                  />
                  <span className="font-semibold text-[#0F1724] truncate">{row.car}</span>
                </span>
                <span className="col-span-2 text-[#5F6878]">{row.cost}</span>
                <span className="col-span-2 text-[#5F6878]">{row.days}</span>
                <span className="col-span-3 flex justify-end">
                  <StatusChip status={row.status} />
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'customers':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#E8F2F6] text-[#1F6F8B] font-display font-bold flex items-center justify-center">
                DB
              </div>
              <div>
                <h4 className="text-base font-display font-bold text-[#0F1724]">
                  Daniel Brooks
                </h4>
                <p className="text-xs text-[#5F6878]">
                  daniel.brooks@example.com · Kingston
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#E8F2F6] text-[#1F6F8B] text-[11px] font-semibold">
              Repeat buyer
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { car: '2020 Honda CR-V EX', date: 'Dec 2026', amount: '$21,400', status: 'Reserved', img: '/images/listing-2.jpg' },
              { car: '2018 Toyota Corolla LE', date: 'Mar 2025', amount: '$13,200', status: 'Sold', img: '/images/listing-1.jpg' },
            ].map((v) => (
              <div key={v.car} className="rounded-xl border border-[#E6E8EC] bg-white overflow-hidden">
                <img src={v.img} alt="" className="w-full h-24 object-cover bg-[#F5F6F8]" />
                <div className="p-3">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold text-[#0F1724] truncate">{v.car}</p>
                    <StatusChip status={v.status} />
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs text-[#5F6878] tnum">
                    <span>{v.date}</span>
                    <span className="font-bold text-[#0F1724]">{v.amount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'documents':
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-display font-bold text-[#0F1724]">
                Deal File · Daniel Brooks
              </h4>
              <p className="text-xs text-[#5F6878]">2020 Honda CR-V EX · Stock #TS-104</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FEF4E6] text-[#B45309] text-[11px] font-semibold">
              1 item flagged
            </span>
          </div>

          <div className="space-y-2">
            {[
              { name: 'Vehicle Title', status: 'ok', label: 'Signed & filed' },
              { name: 'Customer ID Verification', status: 'ok', label: 'Verified' },
              { name: 'Invoice #INV-2291', status: 'ok', label: 'Attached' },
              { name: 'Bill of Sale', status: 'warn', label: 'Signature missing' },
            ].map((doc) => (
              <div
                key={doc.name}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl border ${
                  doc.status === 'warn'
                    ? 'bg-[#FEF4E6]/60 border-[#B45309]/25'
                    : 'bg-white border-[#E6E8EC]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {doc.status === 'warn' ? (
                    <AlertTriangle className="w-4 h-4 text-[#B45309]" strokeWidth={1.5} />
                  ) : (
                    <Check className="w-4 h-4 text-[#15803D]" strokeWidth={2} />
                  )}
                  <span className="text-xs font-semibold text-[#0F1724]">{doc.name}</span>
                </div>
                <span
                  className={`text-[11px] font-semibold ${
                    doc.status === 'warn' ? 'text-[#B45309]' : 'text-[#15803D]'
                  }`}
                >
                  {doc.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'invoices':
      return (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E6E8EC] bg-white p-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E6E8EC]">
              <div className="flex items-center gap-2">
                <Receipt className="w-4 h-4 text-[#0F1724]" strokeWidth={1.5} />
                <span className="text-sm font-bold text-[#0F1724] tnum">INV-2291</span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EAF7EE] text-[#15803D] text-[11px] font-semibold">
                Generated
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3 text-xs tnum">
              <div>
                <span className="text-[#5F6878] block">Customer</span>
                <span className="font-bold text-[#0F1724]">Maria Lopez</span>
              </div>
              <div className="text-right">
                <span className="text-[#5F6878] block">Total</span>
                <span className="font-display font-bold text-lg text-[#0F1724]">$18,900</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs tnum">
            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E8EC]">
              <span className="font-medium text-[#0F1724]">Deposit received</span>
              <span className="font-semibold text-[#15803D]">$6,000 Paid</span>
            </div>
            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-[#E6E8EC]">
              <span className="font-medium text-[#0F1724]">Balance due · Dec 24</span>
              <span className="font-semibold text-[#B45309]">$12,900 Due</span>
            </div>
          </div>
        </div>
      );

    case 'reminders':
      return (
        <div className="space-y-3">
          {[
            {
              title: 'Payment reminder sent',
              sub: 'Maria Lopez · $12,900 balance due in 3 days',
              tag: 'Sent',
              ok: true,
            },
            {
              title: 'Follow-up scheduled',
              sub: 'James Carter · Test drive check-in tomorrow 10:00 AM',
              tag: 'Scheduled',
              ok: false,
            },
            {
              title: 'Document alert sent',
              sub: 'Daniel Brooks · Bill of sale signature link',
              tag: 'Sent',
              ok: true,
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-white border border-[#E6E8EC]"
            >
              <div className="flex items-start gap-2.5">
                {item.ok ? (
                  <Check className="w-4 h-4 text-[#15803D] mt-0.5 shrink-0" strokeWidth={2} />
                ) : (
                  <Calendar className="w-4 h-4 text-[#1F6F8B] mt-0.5 shrink-0" strokeWidth={1.5} />
                )}
                <div>
                  <p className="text-xs font-bold text-[#0F1724]">{item.title}</p>
                  <p className="text-[11px] text-[#5F6878] mt-0.5">{item.sub}</p>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${
                  item.ok
                    ? 'bg-[#EAF7EE] text-[#15803D]'
                    : 'bg-[#E8F2F6] text-[#1F6F8B]'
                }`}
              >
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      );

    case 'reports':
      return (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 tnum">
            <div className="rounded-xl bg-[#F5F6F8] border border-[#E6E8EC] p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-[#5F6878] font-semibold">
                December sales
              </p>
              <p className="font-display font-bold text-2xl text-[#0F1724] mt-1">
                $486,200
              </p>
              <span className="text-[11px] font-semibold text-[#1F6F8B]">+12% vs Nov</span>
            </div>
            <div className="rounded-xl bg-white border border-[#E6E8EC] p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-[#5F6878] font-semibold">
                Top salesperson
              </p>
              <p className="font-display font-bold text-base text-[#0F1724] mt-1">
                James Carter
              </p>
              <span className="text-[11px] font-semibold text-[#1F6F8B]">9 deals closed</span>
            </div>
          </div>

          <div className="rounded-xl bg-white border border-[#E6E8EC] p-4">
            <p className="text-[11px] font-semibold text-[#0F1724] mb-3">Weekly sales</p>
            <div className="flex items-end gap-3 h-24">
              {[
                { label: 'Wk 1', pct: 48 },
                { label: 'Wk 2', pct: 66 },
                { label: 'Wk 3', pct: 74 },
                { label: 'Wk 4', pct: 96 },
              ].map((w, i) => (
                <div key={w.label} className="flex-1 h-full flex flex-col justify-end items-center gap-1.5">
                  <div className="w-full h-20 flex items-end">
                    <div
                      className="w-full rounded-t"
                      style={{
                        height: `${w.pct}%`,
                        backgroundColor: i === 3 ? '#1F6F8B' : '#CBDCE4',
                      }}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-[#5F6878]">{w.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'team':
      return (
        <div className="space-y-2.5">
          {[
            { name: 'James Carter', role: 'Senior Sales', active: '6 active deals', total: '$194k' },
            { name: 'Maria Lopez', role: 'Sales Agent', active: '4 active deals', total: '$152k' },
            { name: 'Kevin Reid', role: 'Finance & Docs', active: '5 files ready', total: '$140k' },
          ].map((member) => (
            <div
              key={member.name}
              className="flex items-center justify-between px-3.5 py-3 rounded-xl bg-white border border-[#E6E8EC] tnum"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E8F2F6] text-[#1F6F8B] text-xs font-bold flex items-center justify-center">
                  {member.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0F1724]">{member.name}</p>
                  <p className="text-[11px] text-[#5F6878]">{member.role}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-[#1F6F8B]">{member.total}</p>
                <p className="text-[10px] text-[#5F6878]">{member.active}</p>
              </div>
            </div>
          ))}
        </div>
      );

    case 'everywhere':
    default:
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-display font-bold text-[#0F1724]">
                Cloud Sync Active
              </h4>
              <p className="text-xs text-[#5F6878]">Same numbers on desk, tablet, and phone</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF7EE] text-[#15803D] text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} /> Backed up
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            {[
              { label: 'Office PC', detail: 'Full dashboard', icon: FileText },
              { label: 'Lot Tablet', detail: 'Quick photos', icon: CarFront },
              { label: 'Your Phone', detail: 'Live alerts', icon: Smartphone },
            ].map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.label}
                  className="p-4 rounded-xl bg-white border border-[#E6E8EC] flex flex-col items-center gap-1.5"
                >
                  <Icon className="w-5 h-5 text-[#0F1724]" strokeWidth={1.5} />
                  <p className="text-xs font-bold text-[#0F1724]">{d.label}</p>
                  <p className="text-[10px] text-[#5F6878]">{d.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      );
  }
}
