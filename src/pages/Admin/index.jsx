import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { APP_ID, me } from '@/api/plugins/auth';
import { getMyMembership, inviteMember, listMembers, listRoles } from '@/api/backoffice/team';
import {
  cancelShopOrder,
  fulfillOrder,
  listCatalogProducts,
  listCustomers,
  listShopOrders,
  listStoreSettings,
  refundOrder,
  saveProduct as saveCatalogProduct,
} from '@/api/backoffice/ecommerce';

export default function Admin() {
  const navigate = useNavigate();
  const [identity, setIdentity] = useState(null);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productTitle, setProductTitle] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productStock, setProductStock] = useState('');
  const [customers, setCustomers] = useState([]);
  const [settings, setSettings] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [refundRef, setRefundRef] = useState('');
  const [refundReason, setRefundReason] = useState('');
  const [members, setMembers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [caps, setCaps] = useState([]);
  const [phone, setPhone] = useState('');
  const [roleId, setRoleId] = useState('');
  const [inviteUrl, setInviteUrl] = useState('');
  const [message, setMessage] = useState('');
  const [section, setSection] = useState('orders');

  useEffect(() => {
    let mounted = true;
    me().then((user) => {
      if (!mounted) return;
      if (user.tokenKind !== 'site_admin' || user.appId !== APP_ID) {
        navigate('/admin/login', { replace: true });
        return;
      }
      setIdentity(user);
      // Own roles + effective capabilities; every section below is gated on them.
      getMyMembership().then((membership) => {
        if (!mounted) return;
        const held = membership?.capabilities || [];
        setCaps(held);
        if (held.includes('team:read') || held.includes('team:manage')) {
          listMembers().then((list) => { if (mounted) setMembers(list); }).catch(() => {});
        }
        if (held.includes('team:manage')) {
          // Only roles the admin can actually grant: every capability must be held.
          listRoles().then((list) => { if (mounted) setRoles(list.filter((role) => role.subjectKinds?.includes('siteUser') && (role.capabilities || []).every((c) => held.includes(c)))); }).catch(() => {});
        }
      }).catch(() => {});
      listShopOrders().then((result) => {
        if (mounted) setOrders(result);
      }).catch((error) => { if (mounted) setMessage(error.message); });
      listCatalogProducts().then((result) => { if (mounted) setProducts(result); }).catch(() => {});
      listCustomers().then((result) => { if (mounted) setCustomers(result); }).catch(() => {});
      listStoreSettings().then((result) => { if (mounted) setSettings(result); }).catch(() => {});
    }).catch(() => { if (mounted) navigate('/admin/login', { replace: true }); });
    return () => { mounted = false; };
  }, [navigate]);

  async function invite(event) {
    event.preventDefault(); setMessage(''); setInviteUrl('');
    try {
      const result = await inviteMember({ phone, roleIds: [roleId] });
      setInviteUrl(result.inviteUrl);
      setMembers((current) => [...current, result.member]);
      setPhone('');
    } catch (error) { setMessage(error.message); }
  }

  async function orderAction(order, action, body = {}) {
    setMessage('');
    try {
      if (action === 'fulfill') await fulfillOrder(order);
      else if (action === 'cancel') await cancelShopOrder(order, body);
      else if (action === 'refund') await refundOrder(order, body);
      const refreshed = await listShopOrders();
      setOrders(refreshed); setSelectedOrder(null); setRefundRef(''); setRefundReason('');
      setMessage('سفارش به‌روزرسانی شد');
    } catch (error) { setMessage(error.message); }
  }

  async function saveProduct(event) {
    event.preventDefault(); setMessage('');
    try {
      const id = editingProduct?._id || editingProduct?.id;
      await saveCatalogProduct({ ...(id ? { _id: id } : {}), title: productTitle.trim(), price: Number(productPrice), stock: Number(productStock) });
      setProducts(await listCatalogProducts());
      setEditingProduct(null); setProductTitle(''); setProductPrice(''); setProductStock('');
      setMessage('محصول ذخیره شد');
    } catch (error) { setMessage(error.message); }
  }

  const can = (capability) => caps.includes(capability);
  const canSeeTeam = can('team:read') || can('team:manage');
  if (!identity) return <main dir="rtl" className="p-8">در حال بررسی دسترسی…</main>;
  return <main dir="rtl" className="mx-auto min-h-screen max-w-6xl px-5 py-8 text-ink">
    <header className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"><div><h1 className="text-2xl font-bold">مدیریت سایت</h1><p className="mt-1 text-sm opacity-70">سفارش‌ها و اعضای تیم</p></div><Link to="/" className="underline">بازگشت به سایت</Link></header>
    <nav className="my-6 flex flex-wrap gap-3">{[['products', 'محصولات', 'product:read'], ['orders', 'سفارش‌ها', 'order:read'], ['customers', 'مشتریان', 'customer:read'], ['settings', 'تنظیمات', 'store:settings:read'], ['members', 'اعضا', null]].filter(([key, , capability]) => (key === 'members' ? canSeeTeam : can(capability))).map(([key, label]) => <button key={key} onClick={() => setSection(key)} aria-current={section === key ? 'page' : undefined} className="rounded-lg border px-4 py-2 focus-visible:outline focus-visible:outline-2">{label}</button>)}</nav>
    {message && <p role="alert" className="mb-4 text-red-700">{message}</p>}
    {section === 'products' && <section><h2 className="mb-4 text-xl font-semibold">محصولات</h2><ul className="divide-y rounded-xl border">{products.map((product) => <li key={product._id || product.id} className="flex justify-between gap-3 p-4"><span>{product.title || product.name}</span><span>{product.price ?? ''}</span><button className="underline" onClick={() => { setEditingProduct(product); setProductTitle(product.title || ''); setProductPrice(String(product.price ?? '')); setProductStock(String(product.stock ?? 0)); }}>ویرایش</button></li>)}</ul>{!products.length && <p>محصولی برای نمایش نیست.</p>}<form onSubmit={saveProduct} className="mt-6 flex flex-wrap gap-3 rounded-xl border p-4"><h3 className="w-full font-semibold">{editingProduct ? 'ویرایش محصول' : 'افزودن محصول'}</h3><label>عنوان<input required maxLength={300} value={productTitle} onChange={(event) => setProductTitle(event.target.value)} className="ms-2 rounded-lg border p-2" /></label><label>قیمت<input required type="number" min="0" value={productPrice} onChange={(event) => setProductPrice(event.target.value)} className="ms-2 rounded-lg border p-2" /></label><label>موجودی<input required type="number" min="0" value={productStock} onChange={(event) => setProductStock(event.target.value)} className="ms-2 rounded-lg border p-2" /></label><button className="rounded-lg border px-4 py-2">ذخیره</button>{editingProduct && <button type="button" className="rounded-lg border px-4 py-2" onClick={() => { setEditingProduct(null); setProductTitle(''); setProductPrice(''); setProductStock(''); }}>انصراف</button>}</form></section>}
    {section === 'orders' && <section><h2 className="mb-4 text-xl font-semibold">سفارش‌ها</h2>{orders.length ? <ul className="divide-y rounded-xl border">{orders.map((order) => <li key={order._id || order.id} className="p-4"><button onClick={() => setSelectedOrder(order)} className="flex w-full flex-wrap justify-between gap-3 text-start underline"><span>{order.orderNumber || order._id || order.id}</span><span>{order.status}</span><span>{order.totalAmount ?? order.total ?? ''}</span></button></li>)}</ul> : <p>سفارشی برای نمایش نیست.</p>}{selectedOrder && <section className="mt-6 rounded-xl border p-5"><h3 className="text-lg font-semibold">جزئیات سفارش {selectedOrder.orderNumber || selectedOrder.id}</h3><p>وضعیت: {selectedOrder.status} · ارسال: {selectedOrder.fulfillmentStatus || 'unfulfilled'}</p><pre className="my-4 overflow-auto whitespace-pre-wrap text-sm">{JSON.stringify({ items: selectedOrder.items, customer: selectedOrder.customer, shipping: selectedOrder.shipping, totals: selectedOrder.totals }, null, 2)}</pre><div className="flex flex-wrap gap-2">{selectedOrder.status === 'paid' && <button onClick={() => void orderAction(selectedOrder, 'fulfill')} className="rounded-lg border px-4 py-2">ارسال</button>}{selectedOrder.status === 'pending' && selectedOrder.fulfillmentStatus === 'unfulfilled' && <button onClick={() => { if (window.confirm('این سفارش لغو شود؟')) void orderAction(selectedOrder, 'cancel', { reason: 'لغو توسط مدیر سایت' }); }} className="rounded-lg border px-4 py-2">لغو</button>}</div>{['paid', 'shipped', 'delivered'].includes(selectedOrder.status) && <form onSubmit={(event) => { event.preventDefault(); if (window.confirm('بازگشت وجه در درگاه انجام شده است؟')) void orderAction(selectedOrder, 'refund', { refundRef, reason: refundReason }); }} className="mt-4 flex flex-wrap gap-2"><label>شناسه بازگشت وجه<input required value={refundRef} onChange={(event) => setRefundRef(event.target.value)} className="ms-2 rounded-lg border p-2" /></label><label>دلیل<input required value={refundReason} onChange={(event) => setRefundReason(event.target.value)} className="ms-2 rounded-lg border p-2" /></label><button className="rounded-lg border px-4 py-2">ثبت مرجوعی</button></form>}</section>}</section>}
    {section === 'customers' && <section><h2 className="mb-4 text-xl font-semibold">مشتریان</h2><ul className="divide-y rounded-xl border">{customers.map((customer) => <li key={customer._id || customer.id} className="p-4">{customer.name || customer.phone || customer.email}</li>)}</ul>{!customers.length && <p>مشتری برای نمایش نیست.</p>}</section>}
    {section === 'settings' && <section><h2 className="mb-4 text-xl font-semibold">تنظیمات فروشگاه</h2><dl className="rounded-xl border p-4">{settings.map((setting) => <div key={setting._id || setting.id}><dt>واحد پول</dt><dd>{setting.currency || 'IRR'}</dd></div>)}</dl></section>}
    {section === 'members' && <section><h2 className="mb-4 text-xl font-semibold">اعضا</h2><ul className="mb-8 divide-y rounded-xl border">{members.map((member) => <li key={member.id} className="flex justify-between gap-3 p-4"><span>{member.invitedPhone || member.userId}</span><span>{member.roleNames?.join('، ')} · {member.status}</span></li>)}</ul>{can('team:manage') && roles.length > 0 && <form onSubmit={invite} className="flex flex-wrap gap-3"><label>شماره همراه<input required value={phone} onChange={(event) => setPhone(event.target.value)} className="ms-2 rounded-lg border p-2" inputMode="tel" /></label><label>نقش<select required value={roleId} onChange={(event) => setRoleId(event.target.value)} className="ms-2 rounded-lg border p-2"><option value="">انتخاب نقش</option>{roles.map((role) => <option key={role.id} value={role.id}>{role.name}</option>)}</select></label><button className="rounded-lg border px-4 py-2">ارسال دعوت</button></form>}{inviteUrl && <p className="mt-4">لینک دعوت: <a href={inviteUrl} className="break-all underline">{inviteUrl}</a></p>}</section>}
  </main>;
}
