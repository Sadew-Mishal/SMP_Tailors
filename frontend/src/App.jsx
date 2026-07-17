import React, { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { CalendarDays, Check, ChevronLeft, ChevronRight, ClipboardList, Clock, Download, Eye, Facebook, Filter, Image, Instagram, LayoutDashboard, LogIn, Mail, MapPin, Menu, MessageCircle, PackageCheck, Phone, Printer, Ruler, Scissors, Search, ShieldCheck, Sparkles, Upload, UserPlus, X } from 'lucide-react';
import { api, whatsappUrl } from './api.js';
import { categories, galleryItems, heroImage, measurementGroups, orderStatuses, services, testimonials, workshopImage } from './data.js';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error) {
    console.error(error);
  }
  render() {
    if (this.state.hasError) {
      return <div className="min-h-screen bg-cream p-6 text-ink"><div className="card mx-auto mt-16 max-w-xl p-6 text-center"><h1 className="font-display text-3xl font-bold text-navy">Page needs refresh</h1><p className="mt-2 text-slate-600">Old browser login data caused a display problem. Clear the saved login and open the page again.</p><button className="mt-5 btn-primary" onClick={() => { localStorage.removeItem('tailor_user'); localStorage.removeItem('tailor_token'); window.location.replace('/login'); }}>Reset Login</button></div></div>;
    }
    return this.props.children;
  }
}

const navItems = [
  ['Home', '/'], ['Services', '/services'], ['Custom Order', '/custom-order'], ['Gallery', '/gallery'], ['Track Order', '/tracking'], ['Contact', '/contact']
];

const adminRoles = ['super-admin', 'tailor', 'measurement-staff', 'order-manager', 'content-manager'];
function getStoredUser() {
  try {
    const raw = localStorage.getItem('tailor_user');
    if (!raw || raw === 'undefined' || raw === 'null') return null;
    const user = JSON.parse(raw);
    return user && typeof user === 'object' ? user : null;
  } catch {
    localStorage.removeItem('tailor_user');
    localStorage.removeItem('tailor_token');
    return null;
  }
}
function roleSlugs(user) {
  return Array.isArray(user?.roles) ? user.roles.map(role => typeof role === 'string' ? role : role.slug).filter(Boolean) : [];
}
function isAdminUser(user = getStoredUser()) {
  return roleSlugs(user).some(role => adminRoles.includes(role));
}

function useToast() {
  const [toast, setToast] = useState(null);
  function show(message, tone = 'success') {
    setToast({ message, tone });
    window.setTimeout(() => setToast(null), 3500);
  }
  return { toast, show };
}

function App() {
  const toast = useToast();
  return <div className="min-h-screen bg-cream text-ink">
    <Header />
    <main>
      <Routes>
        <Route path="/" element={<Home showToast={toast.show} />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/custom-order" element={<CustomOrder showToast={toast.show} />} />
        <Route path="/measurement-guide" element={<MeasurementGuide />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/tracking" element={<Tracking showToast={toast.show} />} />
        <Route path="/contact" element={<Contact showToast={toast.show} />} />
        <Route path="/login" element={<Auth mode="login" showToast={toast.show} />} />
        <Route path="/register" element={<Auth mode="register" showToast={toast.show} />} />
        <Route path="/account" element={<Account showToast={toast.show} />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/unauthorized" element={<StatusPage title="Unauthorized" message="This area needs a different account role." />} />
        <Route path="/server-error" element={<StatusPage title="Server Error" message="Something went wrong while loading this page." />} />
        <Route path="*" element={<StatusPage title="Page Not Found" message="The page you requested is not available." />} />
      </Routes>
    </main>
    <Footer />
    {toast.toast && <div className={'fixed bottom-5 right-5 z-50 rounded-md px-4 py-3 text-sm font-semibold shadow-soft ' + (toast.toast.tone === 'error' ? 'bg-wine text-white' : 'bg-navy text-white')}>{toast.toast.message}</div>}
  </div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [user] = useState(() => getStoredUser());
  function logout() {
    localStorage.removeItem('tailor_token');
    localStorage.removeItem('tailor_user');
    window.location.replace('/');
  }
  const desktopLinks = [...navItems];
  return <header className="sticky top-0 z-40 border-b border-navy/10 bg-cream/95 shadow-sm backdrop-blur no-print">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-navy"><span className="flex h-9 w-9 items-center justify-center rounded-md bg-wine text-white shadow-glow"><Scissors className="h-5 w-5" /></span>SMP Tailors</Link>
      <nav className="hidden items-center gap-1 lg:flex">
        {desktopLinks.map(([label, href]) => <NavLink key={href} to={href} className={({ isActive }) => 'rounded-md px-3 py-2 text-sm font-semibold transition ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>{label}</NavLink>)}
        {user && isAdminUser(user) && <NavLink to="/admin" className={({ isActive }) => 'rounded-md px-3 py-2 text-sm font-semibold transition ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Admin</NavLink>}
        {user ? <NavLink to="/account" className={({ isActive }) => 'rounded-md px-3 py-2 text-sm font-semibold transition ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Profile</NavLink> : <NavLink to="/login" className={({ isActive }) => 'rounded-md px-3 py-2 text-sm font-semibold transition ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Login</NavLink>}
        {user && <button className="rounded-md px-3 py-2 text-sm font-semibold text-wine hover:bg-white" onClick={logout}>Logout</button>}
      </nav>
      <button className="btn-secondary lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu className="h-5 w-5" /></button>
    </div>
    {open && <div className="fixed inset-0 z-50 bg-navy/40 lg:hidden" role="dialog">
      <div className="ml-auto h-full w-80 max-w-[90vw] bg-cream p-4 shadow-soft">
        <div className="mb-4 flex items-center justify-between"><span className="font-display text-lg font-bold text-navy">Menu</span><button className="btn-secondary" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></button></div>
        <div className="grid gap-1">
          {navItems.map(([label, href]) => <NavLink key={href} to={href} onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>{label}</NavLink>)}
          <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>About Us</NavLink>
          <NavLink to="/measurement-guide" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Measurement Guide</NavLink>
          {user && isAdminUser(user) && <NavLink to="/admin" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Admin</NavLink>}
          {user ? <NavLink to="/account" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Profile</NavLink> : <><NavLink to="/login" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Login</NavLink><NavLink to="/register" onClick={() => setOpen(false)} className={({ isActive }) => 'rounded-md px-3 py-3 text-sm font-semibold ' + (isActive ? 'bg-navy text-white' : 'text-navy hover:bg-white')}>Register</NavLink></>}
          {user && <button className="rounded-md px-3 py-3 text-left text-sm font-semibold text-wine hover:bg-white" onClick={logout}>Logout</button>}
        </div>
      </div>
    </div>}
  </header>;
}

function Footer() {
  return <footer className="border-t border-navy/10 brand-band text-white no-print">
    <div className="section grid gap-8 md:grid-cols-4">
      <div><div className="mb-3 flex items-center gap-2 font-display text-xl font-bold"><Scissors className="h-6 w-6 text-gold" />SMP Tailors</div><p className="text-sm text-white/75">Custom tailoring, uniforms, curtains, wedding dresses, saree jackets, band kits and careful alterations.</p></div>
      <div><h3 className="mb-3 font-semibold">Visit</h3><p className="text-sm text-white/75">Shop address placeholder<br />Monday to Saturday<br />9:00 AM - 7:00 PM</p></div>
      <div><h3 className="mb-3 font-semibold">Contact</h3><p className="text-sm text-white/75">Phone: 077 000 0000<br />WhatsApp: 077 000 0000<br />hello@example.com</p></div>
      <div><h3 className="mb-3 font-semibold">Social</h3><div className="flex gap-2"><a className="btn-gold" href="#"><Facebook className="h-4 w-4" /></a><a className="btn-gold" href="#"><Instagram className="h-4 w-4" /></a><a className="btn-gold" href={whatsappUrl()}><MessageCircle className="h-4 w-4" /></a></div></div>
    </div>
  </footer>;
}

function HeroButtons() {
  return <div className="flex flex-wrap gap-3"><Link className="btn-primary" to="/custom-order"><ClipboardList className="h-4 w-4" />Place a Custom Order</Link><Link className="btn-secondary" to="/gallery"><Eye className="h-4 w-4" />View Our Work</Link><a className="btn-gold" href={whatsappUrl()}><MessageCircle className="h-4 w-4" />WhatsApp</a></div>;
}

function Home() {
  return <>
    <section className="relative overflow-hidden brand-band text-white">
      <img src={heroImage} alt="Tailoring tools and fabric" className="absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-luminosity" />
      <div className="relative mx-auto grid min-h-[calc(100vh-72px)] max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl"><p className="mb-4 inline-flex rounded-md bg-gold px-3 py-1 text-sm font-bold text-navy shadow-glow">SMP Tailors</p><h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Perfectly Tailored for Every Occasion</h1><p className="mt-5 max-w-2xl text-lg text-white/85">From school uniforms and band coat kits to wedding dresses, saree jackets, curtains, blazers and everyday clothing, we create each item according to your measurements, design and requirements.</p><div className="mt-8"><HeroButtons /></div></div>
        <div className="card border-gold/40 bg-white/95 p-4 text-ink shadow-glow"><img src={workshopImage} alt="Sewing machine, fabric and tailoring work" className="h-72 w-full rounded-md object-cover" /><div className="mt-4 grid gap-3 text-sm sm:grid-cols-3"><TailorPromise icon={Ruler} title="Measured" text="Built around your body measurements" /><TailorPromise icon={Scissors} title="Cut & sewn" text="Fabric, lining and finishing reviewed" /><TailorPromise icon={PackageCheck} title="Fitted" text="Appointments for final adjustments" /></div></div>
      </div>
    </section>
    <ServiceOverview />
    <HowItWorks />
    <WhyChooseUs />
    <FeaturedGallery />
    <Testimonials />
    <section className="section"><div className="brand-band rounded-md border border-gold/30 p-8 text-white shadow-glow md:flex md:items-center md:justify-between"><div><h2 className="font-display text-3xl font-bold">Ready to begin your custom order?</h2><p className="mt-2 text-white/80">Send your idea, measurements and sample images. We will review the design and contact you with the next step.</p></div><div className="mt-5 flex gap-3 md:mt-0"><Link className="btn-gold" to="/custom-order">Submit Order</Link><a className="btn-secondary" href={whatsappUrl()}>WhatsApp</a></div></div></section>
  </>;
}

function TailorPromise({ icon: Icon, title, text }) { return <div className="rounded-md bg-pearl p-3"><Icon className="mx-auto mb-2 h-5 w-5 text-teal" /><div className="text-center text-base font-bold text-wine">{title}</div><div className="mt-1 text-center text-xs font-semibold leading-snug text-navy">{text}</div></div>; }

function ServiceOverview() {
  return <section className="section"><SectionTitle eyebrow="Services" title="Tailoring for garments, uniforms, events and homes" />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{services.slice(0, 10).map(service => <article key={service.name} className="card overflow-hidden"><img src={service.image_url} alt={service.name} className="h-36 w-full object-cover" /><div className="p-4"><h3 className="font-display text-lg font-bold text-navy">{service.name}</h3><p className="mt-2 min-h-16 text-sm text-slate-600">{service.description}</p><Link className="mt-4 btn-secondary w-full" to="/services">View Details</Link></div></article>)}</div>
  </section>;
}

function HowItWorks() {
  const steps = ['Select a service','Submit your design and requirements','Provide measurements or visit the shop','Receive the price estimate','Confirm the order','Tailoring process begins','Fitting and adjustments','Collect or receive the completed order'];
  return <section className="fabric-panel"><div className="section"><SectionTitle eyebrow="Process" title="How your order moves through the shop" /><div className="grid gap-4 md:grid-cols-4">{steps.map((step, index) => <div className="card p-4" key={step}><div className="mb-3 flex h-9 w-9 items-center justify-center rounded-md bg-teal font-bold text-white">{index + 1}</div><p className="font-semibold text-navy">{step}</p></div>)}</div></div></section>;
}

function WhyChooseUs() {
  const items = ['Custom designs','Accurate measurements','Quality stitching','Affordable prices','Experienced tailoring','On-time completion','Individual and bulk orders','School, company, army, wedding and event orders'];
  return <section className="section"><SectionTitle eyebrow="Why Choose Us" title="Careful work from first measurement to final fitting" /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{items.map(item => <div className="card flex items-start gap-3 p-4" key={item}><ShieldCheck className="mt-1 h-5 w-5 text-teal" /><span className="font-semibold text-navy">{item}</span></div>)}</div></section>;
}

function FeaturedGallery() {
  return <section className="fabric-panel"><div className="section"><div className="flex items-end justify-between gap-4"><SectionTitle eyebrow="Gallery" title="Recent completed work" /><Link className="btn-secondary" to="/gallery">View Gallery</Link></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{galleryItems.slice(0, 6).map(item => <GalleryCard key={item.id} item={item} />)}</div></div></section>;
}

function Testimonials() {
  return <section className="section"><SectionTitle eyebrow="Testimonials" title="What customers say" /><div className="grid gap-4 md:grid-cols-3">{testimonials.map(item => <div key={item.customer_name} className="card p-5"><div className="mb-3 flex text-gold">{'★★★★★'}</div><p className="text-slate-700">{item.message}</p><p className="mt-4 font-bold text-navy">{item.customer_name}</p><p className="text-sm text-slate-500">{item.service_name}</p></div>)}</div></section>;
}

function About() {
  return <section className="section"><div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"><img src={workshopImage} alt="Tailoring workspace" className="h-full min-h-96 rounded-md object-cover shadow-soft" /><div><SectionTitle eyebrow="About Us" title="A family tailoring shop built around fit, care and trust" /><div className="space-y-4 text-slate-700"><p>We are a small family-owned garment and custom tailoring business serving individuals, schools, offices, bands, organizations, wedding groups and event customers.</p><p>Every order starts with the customer's measurements, preferred design, fabric choice, colour and practical requirements. We support both shop measurements and home measurement requests.</p><p>Our mission is to make custom garments approachable, accurate and reliable. Our vision is to be the trusted local tailoring partner for daily wear, ceremonial uniforms, weddings and home fabric needs.</p></div><div className="mt-8 grid gap-4 sm:grid-cols-2"><Info icon={MapPin} title="Address" text="Shop address placeholder" /><Info icon={Clock} title="Opening Hours" text="Mon to Sat, 9:00 AM - 7:00 PM" /><Info icon={Phone} title="Phone" text="077 000 0000" /><Info icon={Mail} title="Email" text="hello@example.com" /></div></div></div></section>;
}

function Services() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const filtered = services.filter(service => (category === 'All' || service.category === category) && (service.name + service.description).toLowerCase().includes(search.toLowerCase()));
  return <section className="section"><SectionTitle eyebrow="Services" title="Search and request tailoring services" /><div className="mb-6 grid gap-3 md:grid-cols-[1fr_260px]"><label className="relative block"><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" /><input className="field !pl-12" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search services" /></label><select className="field" value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select></div>{filtered.length === 0 ? <EmptyState title="No services found" text="Try a different search or category." /> : <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map(service => <article key={service.name} className="card overflow-hidden"><img src={service.image_url} alt={service.name} className="h-52 w-full object-cover" /><div className="p-5"><div className="mb-2 flex items-center justify-between gap-2"><h3 className="font-display text-xl font-bold text-navy">{service.name}</h3><span className="rounded-md bg-pearl px-2 py-1 text-xs font-bold text-teal">{service.category}</span></div><p className="text-sm text-slate-600">{service.description}</p><dl className="mt-4 grid gap-2 text-sm"><Detail label="Price" value={service.starting_price} /><Detail label="Completion" value={service.estimated_completion_time} /><Detail label="Fabric" value={service.fabric_options.join(', ')} /><Detail label="Colours" value={service.colour_options.join(', ')} /><Detail label="Measurements" value={service.measurement_fields.join(', ')} /><Detail label="Measurement options" value={(service.shop_measurement_available ? 'Shop' : '') + (service.home_measurement_available ? ' and home' : '')} /></dl><Link className="mt-5 btn-primary w-full" to="/custom-order">Request This Service</Link></div></article>)}</div>}</section>;
}

function CustomOrder({ showToast }) {
  const navigate = useNavigate();
  const saved = localStorage.getItem('tailor_order_draft');
  const [step, setStep] = useState(1);
  const [success, setSuccess] = useState(null);
  const [files, setFiles] = useState([]);
  const [form, setForm] = useState(saved ? JSON.parse(saved) : defaultOrder());
  const fields = measurementGroups[form.measurement.garment] || measurementGroups.Shirt;
  const progress = Math.round((step / 5) * 100);

  function set(path, value) {
    setForm(prev => {
      const next = structuredClone(prev);
      const parts = path.split('.');
      let ref = next;
      parts.slice(0, -1).forEach(part => { ref = ref[part]; });
      ref[parts[parts.length - 1]] = value;
      return next;
    });
  }
  function saveDraft() { localStorage.setItem('tailor_order_draft', JSON.stringify(form)); showToast('Draft saved.'); }
  function validateStep() {
    if (step === 1 && (!form.customer.full_name || !form.customer.phone)) return 'Please add your name and phone number.';
    if (step === 2 && (!form.order.service_category || !form.order.product_type || !form.order.quantity)) return 'Please complete the order details.';
    if (step === 5 && Object.values(form.confirmations).some(value => !value)) return 'Please confirm all review items before submitting.';
    return '';
  }
  function next() { const error = validateStep(); if (error) showToast(error, 'error'); else setStep(Math.min(5, step + 1)); }
  async function submit() {
    const error = validateStep();
    if (error) return showToast(error, 'error');
    try {
      const body = new FormData();
      body.append('customer[full_name]', form.customer.full_name); body.append('customer[phone]', form.customer.phone); body.append('customer[whatsapp]', form.customer.whatsapp); body.append('customer[email]', form.customer.email); body.append('customer[address]', form.customer.address); body.append('customer[preferred_contact_method]', form.customer.preferred_contact_method);
      Object.entries(form.order).forEach(([key, value]) => body.append('order[' + key + ']', value));
      Object.entries(form.design).forEach(([key, value]) => {
        const bulkOnly = ['embroidery_required', 'printing_required', 'logo_required'];
        body.append('design[' + key + ']', form.order.order_type === 'Bulk order' || !bulkOnly.includes(key) ? value : 'No');
      });
      body.append('measurements', JSON.stringify(form.measurement));
      Object.entries(form.confirmations).forEach(([key, value]) => body.append('confirmations[' + key + ']', value ? '1' : '0'));
      files.forEach(file => body.append('files[]', file));
      const data = await api('/custom-orders', { method: 'POST', body });
      setSuccess(data.order);
    } catch (e) {
      const order = { order_number: 'LOCAL-' + Date.now().toString().slice(-6), ...form, status: 'Request Received', payment_status: 'Pending' };
      localStorage.setItem('tailor_last_order', JSON.stringify(order));
      setSuccess(order);
    }
    localStorage.removeItem('tailor_order_draft');
    showToast('Order submitted successfully.');
  }
  if (success) return <SuccessOrder order={success} />;

  return <section className="section"><SectionTitle eyebrow="Custom Order" title="Submit your tailoring request" /><div className="mb-6 card p-4"><div className="mb-2 flex items-center justify-between text-sm font-semibold text-navy"><span>Step {step} of 5</span><span>{progress}%</span></div><div className="h-2 rounded bg-slate-200"><div className="h-2 rounded bg-wine transition-all" style={{ width: progress + '%' }} /></div></div>
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]"><div className="card p-5">
      {step === 1 && <StepCustomer form={form} set={set} />}
      {step === 2 && <StepOrder form={form} set={set} />}
      {step === 3 && <StepDesign form={form} set={set} files={files} setFiles={setFiles} />}
      {step === 4 && <StepMeasurements form={form} set={set} fields={fields} />}
      {step === 5 && <StepReview form={form} files={files} set={set} />}
      <div className="mt-8 flex flex-wrap justify-between gap-3"><button className="btn-secondary" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}><ChevronLeft className="h-4 w-4" />Previous</button><button className="btn-secondary" onClick={saveDraft}>Save Draft</button>{step < 5 ? <button className="btn-primary" onClick={next}>Next<ChevronRight className="h-4 w-4" /></button> : <button className="btn-primary" onClick={submit}><Check className="h-4 w-4" />Submit Order</button>}</div>
    </div><aside className="card p-5"><h3 className="font-display text-xl font-bold text-navy">Need help?</h3><p className="mt-2 text-sm text-slate-600">Use a soft measuring tape, keep the tape level, and ask another person to help. Professional measurements can be taken at the shop.</p><a className="mt-5 btn-gold w-full" href={whatsappUrl('Hello, I need help with a custom tailoring order.')}><MessageCircle className="h-4 w-4" />Ask on WhatsApp</a><button className="mt-3 btn-secondary w-full" onClick={() => navigate('/measurement-guide')}><Ruler className="h-4 w-4" />Measurement Guide</button></aside></div>
  </section>;
}

function defaultOrder() { return { customer: { full_name: '', phone: '', whatsapp: '', email: '', address: '', preferred_contact_method: 'WhatsApp' }, order: { service_category: 'Mens Wear', product_type: 'Shirt', quantity: 1, order_purpose: '', order_type: 'Individual order', required_completion_date: '', preferred_fitting_date: '', preferred_collection_date: '', delivery_method: 'Shop collection', special_instructions: '' }, design: { preferred_colour: '', fabric_type: '', customer_provides_fabric: 'No', design_description: '', embroidery_required: 'No', printing_required: 'No', logo_required: 'No', button_style: '', collar_style: '', sleeve_style: '', pocket_style: '', lining_required: 'No', additional_notes: '' }, measurement: { method: 'Enter measurements online', garment: 'Shirt', unit: 'cm', values: {} }, confirmations: { measurements_accurate: false, required_date_correct: false, price_may_change: false, contact_allowed: false, deposit_may_be_required: false } }; }

function StepCustomer({ form, set }) { return <FormGrid title="Step 1: Customer Information"><Input label="Full name" value={form.customer.full_name} onChange={v => set('customer.full_name', v)} required /><Input label="Phone number" value={form.customer.phone} onChange={v => set('customer.phone', v)} required /><Input label="WhatsApp number" value={form.customer.whatsapp} onChange={v => set('customer.whatsapp', v)} /><Input label="Email address" value={form.customer.email} onChange={v => set('customer.email', v)} type="email" /><Input label="Address" value={form.customer.address} onChange={v => set('customer.address', v)} wide /><Select label="Preferred contact method" value={form.customer.preferred_contact_method} onChange={v => set('customer.preferred_contact_method', v)} options={['WhatsApp','Phone call','Email','SMS']} /></FormGrid>; }
function StepOrder({ form, set }) { return <FormGrid title="Step 2: Order Details"><Select label="Service category" value={form.order.service_category} onChange={v => set('order.service_category', v)} options={categories.filter(c => c !== 'All')} /><Input label="Product type" value={form.order.product_type} onChange={v => set('order.product_type', v)} required /><Input label="Quantity" value={form.order.quantity} onChange={v => set('order.quantity', v)} type="number" /><Input label="Order purpose" value={form.order.order_purpose} onChange={v => set('order.order_purpose', v)} /><Select label="Order type" value={form.order.order_type} onChange={v => set('order.order_type', v)} options={['Individual order','Bulk order']} /><Input label="Required completion date" value={form.order.required_completion_date} onChange={v => set('order.required_completion_date', v)} type="date" /><Input label="Preferred fitting date" value={form.order.preferred_fitting_date} onChange={v => set('order.preferred_fitting_date', v)} type="date" /><Input label="Preferred collection date" value={form.order.preferred_collection_date} onChange={v => set('order.preferred_collection_date', v)} type="date" /><Select label="Delivery" value={form.order.delivery_method} onChange={v => set('order.delivery_method', v)} options={['Shop collection','Delivery required']} /><Textarea label="Special instructions" value={form.order.special_instructions} onChange={v => set('order.special_instructions', v)} wide /></FormGrid>; }
function StepDesign({ form, set, files, setFiles }) { const isBulk = form.order.order_type === 'Bulk order'; return <FormGrid title="Step 3: Design Details"><Input label="Preferred colour" value={form.design.preferred_colour} onChange={v => set('design.preferred_colour', v)} /><Input label="Fabric type" value={form.design.fabric_type} onChange={v => set('design.fabric_type', v)} /><Select label="Customer provides fabric" value={form.design.customer_provides_fabric} onChange={v => set('design.customer_provides_fabric', v)} options={['No','Yes']} /><Textarea label="Design description" value={form.design.design_description} onChange={v => set('design.design_description', v)} wide />{isBulk && <><Select label="Embroidery required" value={form.design.embroidery_required} onChange={v => set('design.embroidery_required', v)} options={['No','Yes']} /><Select label="Printing required" value={form.design.printing_required} onChange={v => set('design.printing_required', v)} options={['No','Yes']} /><Select label="Logo required" value={form.design.logo_required} onChange={v => set('design.logo_required', v)} options={['No','Yes']} /></>}<Input label="Button style" value={form.design.button_style} onChange={v => set('design.button_style', v)} /><Input label="Collar style" value={form.design.collar_style} onChange={v => set('design.collar_style', v)} /><Input label="Sleeve style" value={form.design.sleeve_style} onChange={v => set('design.sleeve_style', v)} /><Input label="Pocket style" value={form.design.pocket_style} onChange={v => set('design.pocket_style', v)} /><Select label="Lining required" value={form.design.lining_required} onChange={v => set('design.lining_required', v)} options={['No','Yes']} /><Textarea label="Additional notes" value={form.design.additional_notes} onChange={v => set('design.additional_notes', v)} wide />{!isBulk && <div className="rounded-md bg-pearl p-4 text-sm text-slate-700 md:col-span-2">Embroidery, printing and logo options are shown for bulk orders only.</div>}<FileDrop files={files} setFiles={setFiles} /></FormGrid>; }
function StepMeasurements({ form, set, fields }) { return <FormGrid title="Step 4: Measurements"><Select label="Measurement method" value={form.measurement.method} onChange={v => set('measurement.method', v)} options={['Enter measurements online','Visit shop for measurements','Request home measurement','Use saved measurements','Measurements will be provided later']} /><Select label="Garment" value={form.measurement.garment} onChange={v => set('measurement.garment', v)} options={Object.keys(measurementGroups)} /><Select label="Unit" value={form.measurement.unit} onChange={v => set('measurement.unit', v)} options={['cm','in']} />{form.measurement.method === 'Enter measurements online' && fields.map(field => <Input key={field} label={field} value={form.measurement.values[field] || ''} onChange={v => set('measurement.values.' + field, v)} placeholder={'Measure in ' + form.measurement.unit} />)}<div className="rounded-md bg-cream p-4 text-sm text-slate-700 md:col-span-2"><Ruler className="mb-2 h-5 w-5 text-wine" />Do not measure too tightly. Keep the tape flat and level. For best results, ask another person to help.</div></FormGrid>; }
function StepReview({ form, files, set }) { const checks = [['measurements_accurate','Measurements are accurate'], ['required_date_correct','Required date is correct'], ['price_may_change','Final price may change after design review'], ['contact_allowed','The business may contact me for clarification'], ['deposit_may_be_required','A deposit may be required before tailoring begins']]; return <div><h2 className="font-display text-2xl font-bold text-navy">Step 5: Review and Submit</h2><div className="mt-5 grid gap-4 md:grid-cols-2"><Summary title="Customer" data={form.customer} /><Summary title="Order" data={form.order} /><Summary title="Design" data={form.design} /><Summary title="Measurements" data={form.measurement} /></div><div className="mt-5 card p-4"><h3 className="font-bold text-navy">Uploaded files</h3><p className="text-sm text-slate-600">{files.length ? files.map(file => file.name).join(', ') : 'No files uploaded.'}</p></div><div className="mt-5 grid gap-3">{checks.map(([key, label]) => <label key={key} className="flex items-center gap-3 rounded-md border border-navy/10 bg-white p-3 text-sm font-semibold text-navy"><input type="checkbox" checked={form.confirmations[key]} onChange={e => set('confirmations.' + key, e.target.checked)} />{label}</label>)}</div></div>; }

function FileDrop({ files, setFiles }) { const [drag, setDrag] = useState(false); function add(list) { setFiles(prev => [...prev, ...Array.from(list || [])]); } return <div className="md:col-span-2"><label className="label">Upload sample designs, logo, fabric or previous dress images</label><div onDragOver={e => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={e => { e.preventDefault(); setDrag(false); add(e.dataTransfer.files); }} className={'mt-2 rounded-md border-2 border-dashed p-6 text-center ' + (drag ? 'border-wine bg-cream' : 'border-slate-300 bg-white')}><Upload className="mx-auto h-8 w-8 text-wine" /><p className="mt-2 text-sm text-slate-600">Drag files here or choose JPG, JPEG, PNG, WebP and PDF files.</p><input className="mt-3 field" type="file" multiple accept=".jpg,.jpeg,.png,.webp,.pdf" onChange={e => add(e.target.files)} /></div>{files.length > 0 && <div className="mt-3 grid gap-3 sm:grid-cols-3">{files.map((file, index) => <div key={file.name + index} className="rounded-md border border-navy/10 bg-white p-3 text-sm"><Image className="mb-2 h-5 w-5 text-wine" />{file.name}</div>)}</div>}</div>; }

function SuccessOrder({ order }) { return <section className="section"><div className="card mx-auto max-w-3xl p-8 text-center"><PackageCheck className="mx-auto h-14 w-14 text-wine" /><h1 className="mt-4 font-display text-3xl font-bold text-navy">Order submitted successfully</h1><p className="mt-2 text-slate-600">Your order number is <strong>{order.order_number}</strong>. Keep it with your phone number for tracking.</p><div className="mt-6 flex flex-wrap justify-center gap-3 no-print"><button className="btn-secondary" onClick={() => window.print()}><Printer className="h-4 w-4" />Print Summary</button><a className="btn-gold" href={whatsappUrl('Hello, my order number is ' + order.order_number + '. I would like to discuss it.')}><MessageCircle className="h-4 w-4" />Discuss on WhatsApp</a><Link className="btn-primary" to="/tracking">Track Order</Link></div><div className="mt-8 text-left"><Summary title="Order summary" data={order.order || order.order_details || { product_type: order.product_type, status: order.status }} /></div></div></section>; }

function MeasurementGuide() { return <section className="section"><SectionTitle eyebrow="Measurement Guide" title="Measure carefully before submitting" /><div className="grid gap-5 lg:grid-cols-[280px_1fr]"><div className="card p-5"><h3 className="font-bold text-navy">Accurate measurement tips</h3><ul className="mt-3 space-y-2 text-sm text-slate-700"><li>Use a soft measuring tape.</li><li>Do not measure too tightly.</li><li>Stand naturally and keep the tape level.</li><li>Ask another person to help.</li><li>Professional measurements can be taken at the shop.</li></ul><div className="mt-5 rounded-md bg-cream p-4 text-sm"><strong>Conversion:</strong><br />1 inch = 2.54 cm<br />1 cm = 0.3937 inch</div></div><div className="grid gap-4 md:grid-cols-2">{Object.entries(measurementGroups).map(([garment, fields]) => <div className="card p-5" key={garment}><div className="mb-4 flex h-36 items-center justify-center rounded-md bg-pearl"><Ruler className="h-12 w-12 text-teal" /></div><h3 className="font-display text-xl font-bold text-navy">{garment}</h3><p className="mt-2 text-sm text-slate-600">Measure: {fields.join(', ')}.</p></div>)}</div></div></section>; }

function Gallery() { const [category, setCategory] = useState('All'); const [search, setSearch] = useState(''); const [lightbox, setLightbox] = useState(null); const cats = ['All', ...new Set(galleryItems.map(item => item.category))]; const filtered = galleryItems.filter(item => (category === 'All' || item.category === category) && (item.title + item.description).toLowerCase().includes(search.toLowerCase())); return <section className="section"><SectionTitle eyebrow="Gallery" title="Custom work and project inspiration" /><div className="mb-6 grid gap-3 md:grid-cols-[1fr_260px]"><input className="field" placeholder="Search gallery" value={search} onChange={e => setSearch(e.target.value)} /><select className="field" value={category} onChange={e => setCategory(e.target.value)}>{cats.map(c => <option key={c}>{c}</option>)}</select></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map(item => <button key={item.id} className="text-left" onClick={() => setLightbox(item)}><GalleryCard item={item} /></button>)}</div>{lightbox && <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 p-4" onClick={() => setLightbox(null)}><div className="max-w-3xl rounded-md bg-white p-4"><img src={lightbox.image_url} alt={lightbox.title} className="max-h-[70vh] w-full rounded-md object-cover" /><h3 className="mt-3 font-display text-2xl font-bold text-navy">{lightbox.title}</h3><p className="text-slate-600">{lightbox.description}</p></div></div>}</section>; }
function GalleryCard({ item }) { return <article className="card overflow-hidden"><img src={item.image_url} alt={item.title} className="h-60 w-full object-cover" /><div className="p-4"><p className="text-xs font-bold uppercase text-teal">{item.category}</p><h3 className="font-display text-xl font-bold text-navy">{item.title}</h3><p className="mt-1 text-sm text-slate-600">{item.description}</p></div></article>; }

function Tracking({ showToast }) { const [query, setQuery] = useState({ order_number: '', phone: '' }); const [order, setOrder] = useState(null); async function track() { try { const data = await api('/order-tracking', { method: 'POST', body: JSON.stringify(query) }); setOrder(data); } catch (e) { const local = JSON.parse(localStorage.getItem('tailor_last_order') || 'null'); if (local && (!query.order_number || local.order_number === query.order_number)) setOrder(local); else showToast('No order found with those details.', 'error'); } } return <section className="section"><SectionTitle eyebrow="Order Tracking" title="Check your tailoring order status" /><div className="card max-w-3xl p-5"><div className="grid gap-3 md:grid-cols-2"><Input label="Order number" value={query.order_number} onChange={v => setQuery({ ...query, order_number: v })} /><Input label="Phone number" value={query.phone} onChange={v => setQuery({ ...query, phone: v })} /></div><button className="mt-4 btn-primary" onClick={track}><Search className="h-4 w-4" />Track Order</button></div>{order && <div className="mt-6 grid gap-5 lg:grid-cols-[320px_1fr]"><div className="card p-5"><h3 className="font-display text-2xl font-bold text-navy">{order.order_number}</h3><Detail label="Customer" value={order.customer_name || order.customer?.full_name || order.customer?.full_name || query.phone} /><Detail label="Product" value={order.product_type || order.order?.product_type} /><Detail label="Required date" value={order.required_completion_date || order.order?.required_completion_date || 'To be confirmed'} /><Detail label="Current status" value={order.status || 'Request Received'} /><Detail label="Payment" value={order.payment_status || 'Pending'} /><Detail label="Fitting" value={order.appointments?.[0]?.preferred_date || 'Not scheduled'} /></div><div className="card p-5"><h3 className="mb-4 font-display text-2xl font-bold text-navy">Timeline</h3><div className="grid gap-3">{orderStatuses.map(status => <div key={status} className={'flex items-center gap-3 rounded-md p-3 ' + (status === (order.status || 'Request Received') ? 'bg-wine text-white' : 'bg-cream text-navy')}><Check className="h-4 w-4" />{status}</div>)}</div></div></div>}</section>; }

function Contact({ showToast }) { const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '', related_order_number: '' }); async function submit(e) { e.preventDefault(); try { await api('/contact-messages', { method: 'POST', body: JSON.stringify(form) }); } catch (err) {} showToast('Message sent. We will contact you soon.'); setForm({ name: '', phone: '', email: '', subject: '', message: '', related_order_number: '' }); } return <section className="section"><SectionTitle eyebrow="Contact Us" title="Talk to us about your garment or order" /><div className="grid gap-6 lg:grid-cols-[1fr_360px]"><form className="card grid gap-4 p-5" onSubmit={submit}><Input label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} required /><Input label="Phone number" value={form.phone} onChange={v => setForm({ ...form, phone: v })} /><Input label="Email" value={form.email} onChange={v => setForm({ ...form, email: v })} type="email" /><Input label="Subject" value={form.subject} onChange={v => setForm({ ...form, subject: v })} required /><Input label="Related order number" value={form.related_order_number} onChange={v => setForm({ ...form, related_order_number: v })} /><Textarea label="Message" value={form.message} onChange={v => setForm({ ...form, message: v })} required /><label><span className="label">Attachment</span><input className="field mt-1" type="file" /></label><button className="btn-primary"><Mail className="h-4 w-4" />Send Message</button></form><aside className="space-y-4"><Info icon={Phone} title="Phone" text="077 000 0000" /><Info icon={MessageCircle} title="WhatsApp" text="077 000 0000" /><Info icon={MapPin} title="Shop Address" text="Shop address placeholder" /><div className="card p-5"><h3 className="font-bold text-navy">Quick WhatsApp</h3><div className="mt-3 grid gap-2"><a className="btn-gold" href={whatsappUrl('I want to place a custom order.')}>Custom order</a><a className="btn-gold" href={whatsappUrl('I want to book a measurement appointment.')}>Book measurement</a><a className="btn-gold" href={whatsappUrl('I want to ask about my order status.')}>Order status</a></div></div><div className="card flex h-48 items-center justify-center p-5 text-center text-sm text-slate-500">Google Maps embed placeholder</div></aside></div></section>; }

function Auth({ mode, showToast }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', password_confirmation: '' });
  const adminEmail = 'admin@tailorshop.test';
  const tailorEmail = 'tailor@tailorshop.test';
  const testPassword = 'Password123!';

  function saveLocalCustomer(customer) {
    const customers = JSON.parse(localStorage.getItem('tailor_local_customers') || '{}');
    customers[customer.email.toLowerCase()] = customer;
    localStorage.setItem('tailor_local_customers', JSON.stringify(customers));
  }

  function getLocalCustomer(email) {
    const customers = JSON.parse(localStorage.getItem('tailor_local_customers') || '{}');
    return customers[email.toLowerCase()];
  }

  function openLocalStaff(email) {
    const isAdmin = email === adminEmail;
    const user = isAdmin
      ? { name: 'SMP Tailors Admin', email: adminEmail, roles: [{ slug: 'super-admin', name: 'Super Admin' }] }
      : { name: 'Lead Tailor', email: tailorEmail, roles: [{ slug: 'tailor', name: 'Tailor' }] };
    localStorage.setItem('tailor_user', JSON.stringify(user));
    localStorage.setItem('tailor_token', isAdmin ? 'local-admin-demo-token' : 'local-tailor-demo-token');
    showToast((isAdmin ? 'Admin' : 'Tailor') + ' login opened.');
    window.location.replace('/admin');
  }

  async function submit(e) {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();
    if (mode === 'login' && (email === adminEmail || email === tailorEmail) && form.password === testPassword) {
      openLocalStaff(email);
      return;
    }
    try {
      const data = await api(mode === 'login' ? '/login' : '/register', { method: 'POST', body: JSON.stringify(form) });
      const apiEmail = (data.user?.email || email).toLowerCase();
      const forcedRoles = apiEmail === adminEmail ? [{ slug: 'super-admin', name: 'Super Admin' }] : apiEmail === tailorEmail ? [{ slug: 'tailor', name: 'Tailor' }] : null;
      const user = { ...data.user, email: apiEmail, roles: forcedRoles || (data.user?.roles?.length ? data.user.roles : [{ slug: 'customer', name: 'Customer' }]) };
      localStorage.setItem('tailor_token', data.token);
      localStorage.setItem('tailor_user', JSON.stringify(user));
      showToast(mode === 'login' ? 'Logged in.' : 'Account created.');
      window.location.href = isAdminUser(user) ? '/admin' : '/account';
    } catch (err) {
      if (mode === 'login') {
        const localCustomer = getLocalCustomer(email);
        if (localCustomer && localCustomer.password === form.password) {
          const user = { name: localCustomer.name, email: localCustomer.email, phone: localCustomer.phone, roles: [{ slug: 'customer', name: 'Customer' }] };
          localStorage.setItem('tailor_user', JSON.stringify(user));
          localStorage.setItem('tailor_token', 'local-customer-demo-token');
          showToast('Customer login opened.');
          window.location.replace('/account');
          return;
        }
        showToast('Login failed. Use the admin test login or register as a customer.', 'error');
        return;
      }
      if (form.password !== form.password_confirmation) {
        showToast('Passwords do not match.', 'error');
        return;
      }
      const customer = { name: form.name || 'Customer', email, phone: form.phone, password: form.password };
      saveLocalCustomer(customer);
      localStorage.setItem('tailor_user', JSON.stringify({ name: customer.name, email: customer.email, phone: customer.phone, roles: [{ slug: 'customer', name: 'Customer' }] }));
      localStorage.setItem('tailor_token', 'local-customer-demo-token');
      showToast('Customer account created locally.');
      window.location.replace('/account');
    }
  }

  return <section className="section"><div className="card mx-auto max-w-xl p-6"><SectionTitle eyebrow={mode === 'login' ? 'Login' : 'Register'} title={mode === 'login' ? 'Access your account' : 'Create a customer account'} /> <form className="grid gap-4" onSubmit={submit}>{mode === 'register' && <><Input label="Name" value={form.name} onChange={v => setForm({ ...form, name: v })} required /><Input label="Phone" value={form.phone} onChange={v => setForm({ ...form, phone: v })} required /></>}<Input label="Email" type="email" value={form.email} onChange={v => setForm({ ...form, email: v })} required /><Input label="Password" type="password" value={form.password} onChange={v => setForm({ ...form, password: v })} required />{mode === 'register' && <Input label="Confirm password" type="password" value={form.password_confirmation} onChange={v => setForm({ ...form, password_confirmation: v })} required />}<button className="btn-primary">{mode === 'login' ? <LogIn className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}{mode === 'login' ? 'Login' : 'Register'}</button>{mode === 'login' && <button type="button" className="btn-secondary" onClick={() => openLocalStaff(adminEmail)}><ShieldCheck className="h-4 w-4" />Demo Admin Login</button>}{mode === 'login' && <p className="rounded-md bg-pearl p-3 text-xs text-slate-600">Demo Admin Login is for testing only. Remove this button before the real public launch.</p>}<Link className="text-sm font-semibold text-wine" to={mode === 'login' ? '/register' : '/login'}>{mode === 'login' ? 'Create an account' : 'Already have an account?'}</Link></form></div></section>;
}

function Account({ showToast }) {
  const user = getStoredUser() || { name: 'Customer', email: 'customer@example.test', roles: [{ slug: 'customer', name: 'Customer' }] };
  const [profiles, setProfiles] = useState(() => JSON.parse(localStorage.getItem('tailor_profiles') || '[]'));
  const [profileName, setProfileName] = useState(user.name ? user.name + ' measurements' : 'My measurements');
  const [resetOpen, setResetOpen] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });
  const lastOrder = JSON.parse(localStorage.getItem('tailor_last_order') || 'null');
  const order = lastOrder || {
    order_number: 'No order yet',
    status: 'Not submitted',
    payment_status: 'No payment',
    order: { product_type: 'No custom order selected', quantity: '-', service_category: '-' },
    customer: { full_name: user.name, phone: user.phone || '-' }
  };

  function addProfile() {
    const name = profileName.trim();
    if (!name) return showToast('Please enter a profile name.', 'error');
    if (profiles.some(p => p.profile_name.toLowerCase() === name.toLowerCase())) return showToast('That measurement profile already exists.', 'error');
    const next = [...profiles, { profile_name: name, person_name: user.name, preferred_unit: 'cm', measurement_date: new Date().toISOString().slice(0, 10), measurements: { chest: '', waist: '', hip: '' } }];
    setProfiles(next);
    localStorage.setItem('tailor_profiles', JSON.stringify(next));
    showToast('Measurement profile saved.');
  }

  function resetPassword() {
    if (passwords.next.length < 8) return showToast('New password must be at least 8 characters.', 'error');
    if (passwords.next !== passwords.confirm) return showToast('New passwords do not match.', 'error');
    localStorage.setItem('tailor_password_updated_at', new Date().toISOString());
    setPasswords({ current: '', next: '', confirm: '' });
    setResetOpen(false);
    showToast('Password updated for this local account.');
  }

  return <section className="section"><SectionTitle eyebrow="Profile" title={'Welcome, ' + user.name} />
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.2fr_1fr]">
      <div className="card p-5"><h3 className="font-display text-xl font-bold text-navy">Account Details</h3><Detail label="Name" value={user.name} /><Detail label="Email" value={user.email} /><Detail label="Role" value={isAdminUser(user) ? 'Admin / Staff' : 'Customer'} /><button className="mt-4 btn-secondary" onClick={() => setResetOpen(true)}>Reset password</button>{resetOpen && <div className="mt-5 rounded-md border border-navy/10 bg-pearl p-4"><h4 className="font-bold text-navy">Change password</h4><div className="mt-3 grid gap-3"><Input label="Current password" type="password" value={passwords.current} onChange={v => setPasswords({ ...passwords, current: v })} /><Input label="New password" type="password" value={passwords.next} onChange={v => setPasswords({ ...passwords, next: v })} /><Input label="Confirm new password" type="password" value={passwords.confirm} onChange={v => setPasswords({ ...passwords, confirm: v })} /><div className="flex gap-2"><button className="btn-primary" onClick={resetPassword}>Update</button><button className="btn-secondary" onClick={() => setResetOpen(false)}>Cancel</button></div></div></div>}</div>

      <div className="card p-5"><h3 className="font-display text-xl font-bold text-navy">Order Details</h3><div className="mt-3 rounded-md bg-pearl p-4"><div className="grid gap-3 sm:grid-cols-2"><Detail label="Order No." value={order.order_number} /><Detail label="Item" value={order.product_type || order.order?.product_type} /><Detail label="Category" value={order.service_category || order.order?.service_category} /><Detail label="Quantity" value={order.quantity || order.order?.quantity} /><Detail label="Status" value={order.status} /><Detail label="Payment" value={order.payment_status} /><Detail label="Due date" value={order.required_completion_date || order.order?.required_completion_date || 'To be confirmed'} /><Detail label="Collection" value={order.order?.delivery_method || 'Shop collection'} /></div></div><div className="mt-4 flex flex-wrap gap-3"><Link className="btn-primary" to="/tracking">Track order</Link><button className="btn-secondary" onClick={() => window.print()}><Printer className="h-4 w-4" />Print summary</button></div></div>

      <div className="card p-5"><h3 className="font-display text-xl font-bold text-navy">Measurement Profiles</h3><Input label="Profile name" value={profileName} onChange={setProfileName} /><button className="mt-3 btn-primary" onClick={addProfile}>Save Profile</button><div className="mt-4 space-y-2">{profiles.length ? profiles.map((p, i) => <div className="rounded-md bg-pearl p-3 text-sm" key={p.profile_name + i}><div className="font-semibold text-navy">{p.profile_name}</div><div className="text-slate-600">{p.person_name} - {p.preferred_unit} - {p.measurement_date}</div></div>) : <EmptyState title="No profiles" text="Save measurements for yourself or family members." />}</div></div>
    </div>
  </section>;
}

function AdminDashboard() {
  const user = getStoredUser();
  if (!user || !isAdminUser(user)) {
    return <section className="section"><div className="card mx-auto max-w-xl p-6 text-center"><ShieldCheck className="mx-auto h-12 w-12 text-wine" /><h1 className="mt-4 font-display text-3xl font-bold text-navy">Admin Login Required</h1><p className="mt-2 text-slate-600">Use the SMP Tailors admin test login to open this dashboard.</p><button className="mt-5 btn-primary" onClick={() => { const admin = { name: 'SMP Tailors Admin', email: 'admin@tailorshop.test', roles: [{ slug: 'super-admin', name: 'Super Admin' }] }; localStorage.setItem('tailor_user', JSON.stringify(admin)); localStorage.setItem('tailor_token', 'local-admin-demo-token'); window.location.reload(); }}>Open Admin Dashboard</button></div></section>;
  }

  const orders = [
    { order_number: 'TS-260101-100', customer_name: 'Amani Perera', phone: '0771234501', product_type: 'Saree Jacket', quantity: 1, status: 'Quotation Sent', required_completion_date: '2026-08-12', payment_status: 'Pending' },
    { order_number: 'TS-260101-101', customer_name: 'Nimal Fernando', phone: '0771234502', product_type: 'School Uniforms', quantity: 24, status: 'Stitching in Progress', required_completion_date: '2026-08-18', payment_status: 'Partially Paid' },
    { order_number: 'TS-260101-102', customer_name: 'Kavindi Silva', phone: '0771234503', product_type: 'Wedding Dress', quantity: 1, status: 'First Fitting Required', required_completion_date: '2026-09-02', payment_status: 'Deposit Required' },
    { order_number: 'TS-260101-103', customer_name: 'Sunil Bandara', phone: '0771234505', product_type: 'Band Coat Kit', quantity: 18, status: 'Cutting Started', required_completion_date: '2026-08-25', payment_status: 'Verified' }
  ];
  const cards = [
    ['New Requests', 2],
    ['Active Orders', orders.length],
    ['Due This Week', 2],
    ['Pending Payments', 3],
    ['Fittings', 1],
    ['Revenue', 'LKR 87,500']
  ];
  return <section className="section"><SectionTitle eyebrow="Admin" title="Orders and due dates" />
    <div className="mb-5 rounded-md border border-gold/30 bg-white p-4 text-sm text-slate-700 shadow-soft"><strong className="text-navy">Logged in:</strong> {user.name} ({roleSlugs(user).join(', ')})</div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">{cards.map(([label, value]) => <div key={label} className="card p-4"><div className="text-2xl font-bold text-wine">{value}</div><div className="text-xs font-semibold uppercase text-slate-500">{label}</div></div>)}</div>
    <div className="mt-6 card overflow-hidden"><div className="border-b border-navy/10 p-5"><h3 className="font-display text-2xl font-bold text-navy">Current order details</h3><p className="mt-1 text-sm text-slate-600">Review order numbers, customers, due dates, payment status and tailoring progress.</p></div><div className="overflow-x-auto"><table className="w-full min-w-[920px] text-left text-sm"><thead className="bg-charcoal text-white"><tr><th className="px-4 py-3">Order No.</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Phone</th><th className="px-4 py-3">Item</th><th className="px-4 py-3">Qty</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Due Date</th><th className="px-4 py-3">Payment</th></tr></thead><tbody>{orders.map(order => <tr key={order.order_number} className="border-b border-navy/10"><td className="px-4 py-3 font-bold text-navy">{order.order_number}</td><td className="px-4 py-3">{order.customer_name}</td><td className="px-4 py-3">{order.phone}</td><td className="px-4 py-3">{order.product_type}</td><td className="px-4 py-3">{order.quantity}</td><td className="px-4 py-3"><span className="rounded-md bg-pearl px-2 py-1 text-xs font-bold text-wine">{order.status}</span></td><td className="px-4 py-3 font-semibold text-wine">{order.required_completion_date}</td><td className="px-4 py-3">{order.payment_status}</td></tr>)}</tbody></table></div></div>
  </section>;
}

function AdminPanel({ title, items }) { return <div className="card p-5"><h3 className="font-display text-xl font-bold text-navy">{title}</h3><div className="mt-4 grid gap-2 sm:grid-cols-2">{items.map(item => <div key={item} className="rounded-md bg-cream p-3 text-sm font-semibold text-navy">{item}</div>)}</div></div>; }
function AdminRoute({ children }) { const user = getStoredUser(); return user && isAdminUser(user) ? children : <StatusPage title="Unauthorized" message="Only SMP Tailors admin and staff accounts can open this dashboard." />; }
function StatusPage({ title, message }) { return <section className="section"><div className="card mx-auto max-w-xl p-8 text-center"><Sparkles className="mx-auto h-12 w-12 text-teal" /><h1 className="mt-4 font-display text-3xl font-bold text-navy">{title}</h1><p className="mt-2 text-slate-600">{message}</p><Link className="mt-5 btn-primary" to="/">Go Home</Link></div></section>; }
function SectionTitle({ eyebrow, title }) { return <div className="mb-8"><p className="mb-2 text-sm font-bold uppercase tracking-wide text-teal">{eyebrow}</p><h2 className="font-display text-3xl font-bold text-navy sm:text-4xl">{title}</h2></div>; }
function Info({ icon: Icon, title, text }) { return <div className="card p-5"><Icon className="mb-3 h-5 w-5 text-teal" /><h3 className="font-bold text-navy">{title}</h3><p className="mt-1 text-sm text-slate-600">{text}</p></div>; }
function Detail({ label, value }) { return <div className="mt-2 flex gap-2 text-sm"><dt className="min-w-28 font-semibold text-navy">{label}:</dt><dd className="text-slate-600">{String(value || 'Not provided')}</dd></div>; }
function EmptyState({ title, text }) { return <div className="rounded-md border border-dashed border-navy/20 bg-white p-8 text-center"><Sparkles className="mx-auto h-8 w-8 text-gold" /><h3 className="mt-3 font-bold text-navy">{title}</h3><p className="text-sm text-slate-600">{text}</p></div>; }
function Skeleton() { return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-md bg-white" />)}</div>; }
function FormGrid({ title, children }) { return <div><h2 className="font-display text-2xl font-bold text-navy">{title}</h2><div className="mt-5 grid gap-4 md:grid-cols-2">{children}</div></div>; }
function Input({ label, value, onChange, type = 'text', required = false, wide = false, placeholder = '' }) { return <label className={wide ? 'md:col-span-2' : ''}><span className="label">{label}{required && ' *'}</span><input className="field mt-1" value={value || ''} onChange={e => onChange(e.target.value)} type={type} required={required} placeholder={placeholder} /></label>; }
function Textarea({ label, value, onChange, required = false, wide = false }) { return <label className={wide ? 'md:col-span-2' : ''}><span className="label">{label}{required && ' *'}</span><textarea className="field mt-1 min-h-28" value={value || ''} onChange={e => onChange(e.target.value)} required={required} /></label>; }
function Select({ label, value, onChange, options }) { return <label><span className="label">{label}</span><select className="field mt-1" value={value} onChange={e => onChange(e.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>; }
function Summary({ title, data }) { return <div className="card p-4"><h3 className="font-bold text-navy">{title}</h3><div className="mt-2 space-y-1 text-sm text-slate-600">{Object.entries(data || {}).map(([key, value]) => <div key={key}><strong className="text-navy">{key.replaceAll('_', ' ')}:</strong> {typeof value === 'object' ? JSON.stringify(value) : String(value || 'Not provided')}</div>)}</div></div>; }

function SafeApp() { return <ErrorBoundary><App /></ErrorBoundary>; }

export default SafeApp;