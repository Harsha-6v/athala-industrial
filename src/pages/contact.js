import Head from "next/head";
import Layout from "../components/Layout";
import { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/router";
import { IconHandshake, IconTools, IconTicket, IconBuilding, IconPlus, IconTrash } from "../components/IconDictionary";

// FIX: Removed heavy imports (validator, libphonenumber-js) to reduce bundle size
// import validator from 'validator'; 
// import { isValidPhoneNumber } from 'libphonenumber-js';

// Import data for getStaticProps
import categoriesData from "../data/categories.json";
import productsData from "../data/products.json";

export async function getStaticProps() {
  return {
    props: {
      categories: categoriesData,
      products: productsData
    }
  }
}

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", 
  "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", 
  "Dadra and Nagar Haveli", "Daman and Diu", "Delhi", "Lakshadweep", "Puducherry"
];

// MODES defined outside component (Stable Constant) - Fixes useEffect warning
const MODES = [
  { id: "bulk", label: "Bulk Order", icon: IconHandshake, desc: "For OEMs & Large Volume Supplies" },
  { id: "custom", label: "Custom Order", icon: IconTools, desc: "Bespoke Engineering & Modifications" },
  { id: "service", label: "Service & Support", icon: IconTicket, desc: "Warranty & Repairs" },
  { id: "dealership", label: "Dealership", icon: IconBuilding, desc: "Become an Authorized Partner" },
];

const InputField = ({ label, name, type = "text", value, onChange, error, placeholder, required, ...props }) => (
  <div className="w-full">
    <label htmlFor={name} className="block text-xs font-bold text-gray-500 uppercase mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {type === 'textarea' ? (
      <textarea
        id={name} name={name} rows={props.rows || 3}
        className={`w-full p-3 rounded-lg border outline-none transition-all ${error ? 'border-red-500 bg-red-50 focus:border-red-600' : 'border-gray-300 focus:border-blue-500'}`}
        value={value} onChange={onChange} placeholder={placeholder}
        aria-invalid={!!error}
      />
    ) : (
      <input
        id={name} type={type} name={name}
        className={`w-full p-3 rounded-lg border outline-none transition-all ${error ? 'border-red-500 bg-red-50 focus:border-red-600' : 'border-gray-300 focus:border-blue-500'}`}
        value={value} onChange={onChange} placeholder={placeholder}
        aria-invalid={!!error}
        {...props}
      />
    )}
    {error && <p role="alert" className="text-red-500 text-xs mt-1 font-medium">{error}</p>}
  </div>
);

export default function ContactPage({ categories, products }) {
  const router = useRouter();

  const [activeMode, setActiveMode] = useState("bulk");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // States
  const initialContact = { name: "", email: "", phone: "" };
  const initialAddress = { address: "", city: "", state: "", pincode: "", country: "India" };
  const initialRows = [{ category: "", product: "", quantity: "", specs: "" }];
  
  const [contactInfo, setContactInfo] = useState(initialContact);
  const [addressInfo, setAddressInfo] = useState(initialAddress);
  const [companyInfo, setCompanyInfo] = useState({ company: "", gst: "" });
  const [productRows, setProductRows] = useState(initialRows);
  const [serviceInfo, setServiceInfo] = useState({ invoiceNo: "", category: "", product: "", message: "" });
  const [dealerInfo, setDealerInfo] = useState({ businessName: "", businessType: "", space: "", turnover: "", gst: "", message: "" });

  const categoryMap = useMemo(() => {
    return categories.reduce((acc, cat) => {
      acc[cat.name] = cat;
      return acc;
    }, {});
  }, [categories]);

  const getProductsByCategory = (catName) => {
    const category = categoryMap[catName];
    if (!category) return [];
    const subCatIds = category.subCategories?.map(s => s.id) || [];
    return products.filter(p => subCatIds.includes(p.subCategory));
  };

  // Auto-clear status message after 3 seconds
  useEffect(() => {
    if (status) {
      const timer = setTimeout(() => {
        setStatus("");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [status]);

  // Handle routing to specific mode
  useEffect(() => {
    if (router.isReady && router.query.mode) {
      const mode = router.query.mode;
      if (MODES.some(m => m.id === mode)) setActiveMode(mode);
    }
  }, [router.isReady, router.query.mode]); 

  const handleRowChange = (index, field, value) => {
    const newRows = [...productRows];
    if (field === 'quantity') {
      if (value !== "" && (parseInt(value) < 1 || !/^\d+$/.test(value))) return;
    }
    newRows[index][field] = value;
    if (field === 'category') newRows[index].product = ""; 
    setProductRows(newRows);
  };

  const addRow = () => {
    if (productRows.length >= 10) {
      setErrors({ ...errors, maxRows: "Limit reached: Maximum 10 items allowed." });
      return;
    }
    setProductRows([...productRows, { category: "", product: "", quantity: "", specs: "" }]);
    if (errors.maxRows) setErrors({ ...errors, maxRows: null });
  };
  
  const removeRow = (index) => {
    if (productRows.length > 1) {
      setProductRows(productRows.filter((_, i) => i !== index));
      if (errors.maxRows) {
        setErrors(prev => {
          const { maxRows, ...rest } = prev;
          return rest;
        });
      }
    }
  };

  // --- LIGHTWEIGHT CLIENT VALIDATION (Regex only) ---
  const validate = () => {
    let errs = {};
    
    if (!contactInfo.name.trim()) errs.name = "Name is required";
    
    // Basic Email Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!contactInfo.email || !emailRegex.test(contactInfo.email)) {
      errs.email = "Please enter a valid email address";
    }

    // Basic Indian Mobile Regex (Starts with 6-9, 10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    const cleanPhone = contactInfo.phone ? contactInfo.phone.replace(/\D/g, '') : '';
    
    if (!contactInfo.phone) {
      errs.phone = "Phone number is required";
    } else if (!phoneRegex.test(cleanPhone.slice(-10))) {
      errs.phone = "Enter a valid 10-digit mobile number";
    }

    if (activeMode === 'bulk' || activeMode === 'custom') {
      if (!companyInfo.company.trim()) errs.company = "Company Name required";
      if (!addressInfo.state) errs.state = "State required";
      if (!addressInfo.city.trim()) errs.city = "City required";
      // Basic Pincode check
      if (addressInfo.pincode && !/^\d{6}$/.test(addressInfo.pincode)) {
        errs.pincode = "Invalid 6-digit Pincode";
      }
      
      productRows.forEach((row, i) => {
        if (!row.category || !row.product || !row.quantity || parseInt(row.quantity) < 1) {
            errs[`row_${i}`] = "Invalid row details";
        }
      });
    }

    if (activeMode === 'service') {
      if (!serviceInfo.invoiceNo.trim()) errs.invoiceNo = "Invoice No required";
      if (!serviceInfo.category) errs.serviceCategory = "Category required";
      if (!serviceInfo.product) errs.serviceProduct = "Product required";
      if (!serviceInfo.message.trim()) errs.serviceMessage = "Description required";
      if (addressInfo.pincode && !/^\d{6}$/.test(addressInfo.pincode)) {
        errs.pincode = "Invalid 6-digit Pincode";
      }
    }

    if (activeMode === 'dealership') {
      if (!dealerInfo.businessName.trim()) errs.businessName = "Business Name required";
      if (!dealerInfo.businessType) errs.businessType = "Business Type required";
      if (!dealerInfo.gst.trim()) errs.dealerGst = "GST No required";
      if (!addressInfo.address.trim()) errs.address = "Address required";
      if (addressInfo.pincode && !/^\d{6}$/.test(addressInfo.pincode)) {
        errs.pincode = "Invalid 6-digit Pincode";
      }
    }

    setErrors(errs);
    
    if (Object.keys(errs).length > 0) {
      setTimeout(() => {
        const firstErrorElement = document.querySelector('[aria-invalid="true"]');
        if (firstErrorElement) {
          firstErrorElement.focus();
          firstErrorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);
    setStatus("");

    const payload = {
      type: activeMode,
      ...contactInfo,
      ...(activeMode === 'bulk' || activeMode === 'custom' ? { ...companyInfo, ...addressInfo, products: productRows } : {}),
      ...(activeMode === 'service' ? { ...serviceInfo, ...addressInfo } : {}),
      ...(activeMode === 'dealership' ? { ...dealerInfo, ...addressInfo } : {}),
    };

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      if (res.ok) {
        setStatus("Success! We will contact you shortly.");
        setContactInfo(initialContact);
        setAddressInfo(initialAddress);
        setCompanyInfo({ company: "", gst: "" });
        setProductRows(initialRows);
        setServiceInfo({ invoiceNo: "", category: "", product: "", message: "" });
        setDealerInfo({ businessName: "", businessType: "", space: "", turnover: "", gst: "", message: "" });
        setErrors({});
      } else {
        const errorData = await res.json();
        setStatus(errorData.message || "Failed to send. Please try again.");
      }
    } catch (error) {
      setStatus("Error connecting to server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <Head><title>Contact Us | Athala</title></Head>

      <div className="bg-slate-900 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-300">Get in Touch</span>
        </h1>
        <p className="text-blue-200 mb-8">Select your requirement below to route your request correctly.</p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-medium text-gray-400">
            <a href="mailto:athalaindustrialpvtltd@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                athalaindustrialpvtltd@gmail.com
            </a>
            <span className="hidden sm:block text-gray-600">|</span>
            <a href="tel:+918919486930" className="flex items-center gap-2 hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +91 89194 86930
            </a>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-10 mb-20 relative z-10">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            
            <div className="grid grid-cols-2 md:grid-cols-4 border-b border-gray-200 bg-gray-50">
                {MODES.map(mode => {
                    const Icon = mode.icon;
                    const isActive = activeMode === mode.id;
                    return (
                        <button key={mode.id} onClick={() => { setActiveMode(mode.id); setErrors({}); setStatus(""); }}
                            className={`p-4 flex flex-col items-center justify-center gap-2 transition-all border-b-4 ${isActive ? 'border-blue-600 bg-white text-blue-600 shadow-sm' : 'border-transparent text-gray-500 hover:bg-gray-100'}`}
                        >
                            <Icon className="w-6 h-6" />
                            <span className="text-xs font-bold uppercase">{mode.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="p-8">
                <div className="mb-8 text-center">
                    <h2 className="text-2xl font-bold text-slate-800">{MODES.find(m => m.id === activeMode).label}</h2>
                    <p className="text-sm text-gray-500">{MODES.find(m => m.id === activeMode).desc}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                    {/* 1. COMMON INFO */}
                    <div className="p-6 bg-gray-50 rounded-xl border border-gray-200">
                        <h3 className="text-sm font-bold text-gray-700 uppercase mb-4">Contact Details</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <InputField name="name" label="Full Name" required value={contactInfo.name} onChange={e => setContactInfo({...contactInfo, name: e.target.value})} error={errors.name} placeholder="Your Name" />
                            <InputField name="email" type="email" label="Email Address" required value={contactInfo.email} onChange={e => setContactInfo({...contactInfo, email: e.target.value})} error={errors.email} placeholder="you@example.com" />
                            <InputField name="phone" type="tel" label="Phone Number" required value={contactInfo.phone} onChange={e => setContactInfo({...contactInfo, phone: e.target.value})} error={errors.phone} placeholder="+91..." />
                        </div>
                    </div>

                    {/* 2. ADDRESS BLOCK (Bulk/Custom) */}
                    {(activeMode === 'bulk' || activeMode === 'custom') && (
                        <>
                            <div className="grid md:grid-cols-2 gap-6">
                                <InputField name="company" label="Company Name" required value={companyInfo.company} onChange={e => setCompanyInfo({...companyInfo, company: e.target.value})} error={errors.company} />
                                <InputField name="gst" label="GST No" value={companyInfo.gst} onChange={e => setCompanyInfo({...companyInfo, gst: e.target.value})} />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="state" className="block text-xs font-bold text-gray-500 uppercase mb-1">State <span className="text-red-500">*</span></label>
                                    <select id="state" className={`w-full p-3 rounded-lg border ${errors.state ? 'border-red-500' : 'border-gray-300'}`}
                                        value={addressInfo.state} onChange={e => setAddressInfo({...addressInfo, state: e.target.value})}>
                                        <option value="">Select State</option>
                                        {INDIAN_STATES.map(st => <option key={st} value={st}>{st}</option>)}
                                    </select>
                                    {errors.state && <p role="alert" className="text-red-500 text-xs mt-1 font-medium">{errors.state}</p>}
                                </div>
                                <InputField name="city" label="City" required value={addressInfo.city} onChange={e => setAddressInfo({...addressInfo, city: e.target.value})} error={errors.city} />
                                <InputField name="pincode" label="Pincode" value={addressInfo.pincode} onChange={e => setAddressInfo({...addressInfo, pincode: e.target.value})} error={errors.pincode} />
                                <InputField name="address" label="Full Address" value={addressInfo.address} onChange={e => setAddressInfo({...addressInfo, address: e.target.value})} />
                            </div>

                            {/* PRODUCT ROWS */}
                            <div className="border border-gray-200 rounded-xl overflow-hidden mt-6">
                                <div className="bg-blue-50 p-3 border-b border-gray-200 flex justify-between items-center flex-wrap gap-2">
                                    <h3 className="text-sm font-bold text-blue-800 uppercase">Product Requirements</h3>
                                    <div className="flex items-center gap-4">
                                        {/* New Error Message Display */}
                                        {errors.maxRows && (
                                            <span role="alert" className="text-red-600 text-xs font-bold animate-pulse">
                                                {errors.maxRows}
                                            </span>
                                        )}
                                        
                                        <button 
                                            type="button" 
                                            onClick={addRow} 
                                            className={`flex items-center gap-1 text-xs font-bold transition-colors ${
                                                productRows.length >= 10 
                                                ? 'text-gray-400 cursor-not-allowed' 
                                                : 'text-blue-600 hover:underline'
                                            }`}
                                        >
                                            <IconPlus className="w-4 h-4" /> Add Row
                                        </button>
                                    </div>
                                </div>
                                <div className="p-4 space-y-4">
                                    {productRows.map((row, index) => (
                                        <div key={index} className="flex flex-col md:flex-row gap-4 items-start md:items-center p-4 bg-gray-50 rounded-lg relative group">
                                            <div className="flex-1 w-full">
                                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Category</label>
                                                <select className="w-full p-2 rounded border border-gray-300 text-sm"
                                                    value={row.category} onChange={e => handleRowChange(index, 'category', e.target.value)}>
                                                    <option value="">Select...</option>
                                                    {Object.values(categoryMap).map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                                </select>
                                            </div>
                                            <div className="flex-1 w-full">
                                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Product</label>
                                                <select className="w-full p-2 rounded border border-gray-300 text-sm"
                                                    value={row.product} onChange={e => handleRowChange(index, 'product', e.target.value)} disabled={!row.category}>
                                                    <option value="">Select...</option>
                                                    {getProductsByCategory(row.category).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                                                </select>
                                            </div>
                                            <div className="w-full md:w-24">
                                                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Qty</label>
                                                <input 
                                                    type="number" 
                                                    min="1" 
                                                    className="w-full p-2 rounded border border-gray-300 text-sm"
                                                    value={row.quantity} 
                                                    onChange={e => handleRowChange(index, 'quantity', e.target.value)}
                                                    onKeyDown={(e) => ["e", "E", "+", "-", "."].includes(e.key) && e.preventDefault()}
                                                />
                                            </div>
                                            {activeMode === 'custom' && (
                                                <div className="flex-1 w-full">
                                                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Custom Specs</label>
                                                    <input type="text" placeholder="Dimensions, voltage etc." className="w-full p-2 rounded border border-gray-300 text-sm"
                                                        value={row.specs} onChange={e => handleRowChange(index, 'specs', e.target.value)} />
                                                </div>
                                            )}
                                            <button type="button" onClick={() => removeRow(index)} className="text-red-400 hover:text-red-600 p-2 mt-4 md:mt-0" aria-label="Remove Row">
                                                <IconTrash />
                                            </button>
                                        </div>
                                    ))}
                                    {Object.keys(errors).some(k => k.startsWith('row_')) && <p role="alert" className="text-red-500 text-xs">Please fill all product details.</p>}
                                </div>
                            </div>
                        </>
                    )}

                    {/* SERVICE MODE */}
                    {activeMode === 'service' && (
                        <div className="grid md:grid-cols-2 gap-6 animate-fadeIn">
                            <div className="md:col-span-2">
                                <InputField name="invoiceNo" label="Invoice / Warranty Card No" required value={serviceInfo.invoiceNo} onChange={e => setServiceInfo({...serviceInfo, invoiceNo: e.target.value})} error={errors.invoiceNo} />
                            </div>
                            <div>
                                <label htmlFor="serviceCategory" className="block text-xs font-bold text-gray-500 uppercase mb-1">Category <span className="text-red-500">*</span></label>
                                <select id="serviceCategory" className={`w-full p-3 rounded-lg border ${errors.serviceCategory ? 'border-red-500' : 'border-gray-300'}`}
                                    value={serviceInfo.category} onChange={e => setServiceInfo({...serviceInfo, category: e.target.value, product: ""})}
                                    aria-invalid={!!errors.serviceCategory}
                                >
                                    <option value="">Select Category</option>
                                    {Object.values(categoryMap).map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                                </select>
                                {errors.serviceCategory && <p className="text-red-500 text-xs mt-1">{errors.serviceCategory}</p>}
                            </div>
                            <div>
                                <label htmlFor="serviceProduct" className="block text-xs font-bold text-gray-500 uppercase mb-1">Product <span className="text-red-500">*</span></label>
                                <select id="serviceProduct" className={`w-full p-3 rounded-lg border ${errors.serviceProduct ? 'border-red-500' : 'border-gray-300'}`}
                                    value={serviceInfo.product} onChange={e => setServiceInfo({...serviceInfo, product: e.target.value})} disabled={!serviceInfo.category}
                                    aria-invalid={!!errors.serviceProduct}
                                >
                                    <option value="">Select Product</option>
                                    {getProductsByCategory(serviceInfo.category).map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                                </select>
                                {errors.serviceProduct && <p className="text-red-500 text-xs mt-1">{errors.serviceProduct}</p>}
                            </div>
                            <div className="md:col-span-2">
                                <InputField name="message" type="textarea" label="Describe the Issue" required value={serviceInfo.message} onChange={e => setServiceInfo({...serviceInfo, message: e.target.value})} error={errors.serviceMessage} />
                            </div>
                            
                            {/* Service Address */}
                            <div>
                                <label htmlFor="serviceState" className="block text-xs font-bold text-gray-500 uppercase mb-1">State</label>
                                <select id="serviceState" className="w-full p-3 rounded-lg border border-gray-300" value={addressInfo.state} onChange={e => setAddressInfo({...addressInfo, state: e.target.value})}>
                                    <option value="">Select State</option>
                                    {INDIAN_STATES.map(st => <option key={st} value={st}>{st}</option>)}
                                </select>
                            </div>
                            <InputField name="city" label="City" value={addressInfo.city} onChange={e => setAddressInfo({...addressInfo, city: e.target.value})} />
                            <InputField name="pincode" label="Pincode" value={addressInfo.pincode} onChange={e => setAddressInfo({...addressInfo, pincode: e.target.value})} error={errors.pincode} />
                            <InputField name="address" label="Full Address" value={addressInfo.address} onChange={e => setAddressInfo({...addressInfo, address: e.target.value})} />
                        </div>
                    )}

                    {/* DEALERSHIP MODE */}
                    {activeMode === 'dealership' && (
                        <div className="grid md:grid-cols-2 gap-6 animate-fadeIn">
                            <InputField name="businessName" label="Current Business Name" required value={dealerInfo.businessName} onChange={e => setDealerInfo({...dealerInfo, businessName: e.target.value})} error={errors.businessName} />
                            <div>
                              <label htmlFor="businessType" className="block text-xs font-bold text-gray-500 uppercase mb-1">
                                Business Type <span className="text-red-500">*</span>
                              </label>
                              
                              <select 
                                id="businessType" 
                                className={`w-full p-3 rounded-lg border outline-none transition-all ${
                                  errors.businessType 
                                    ? 'border-red-500 bg-red-50 focus:border-red-600' 
                                    : 'border-gray-300 focus:border-blue-500'
                                }`}
                                value={dealerInfo.businessType} 
                                onChange={e => setDealerInfo({...dealerInfo, businessType: e.target.value})}
                                aria-invalid={!!errors.businessType}
                              >
                                <option value="">Select Type</option>
                                <option value="Retailer">Retailer</option>
                                <option value="Distributor">Distributor</option>
                                <option value="New Business">New Business</option>
                              </select>

                              {errors.businessType && (
                                <p role="alert" className="text-red-500 text-xs mt-1 font-medium">
                                  {errors.businessType}
                                </p>
                              )}
                            </div>
                            <InputField name="gst" label="GST No" required value={dealerInfo.gst} onChange={e => setDealerInfo({...dealerInfo, gst: e.target.value})} error={errors.dealerGst} />
                            <InputField name="space" label="Shop Space (Sq ft)" value={dealerInfo.space} onChange={e => setDealerInfo({...dealerInfo, space: e.target.value})} />
                            <InputField name="turnover" label="Annual Turnover" value={dealerInfo.turnover} onChange={e => setDealerInfo({...dealerInfo, turnover: e.target.value})} />
                            
                            <div className="md:col-span-2">
                                <InputField name="address" type="textarea" rows={2} label="Full Address" required value={addressInfo.address} onChange={e => setAddressInfo({...addressInfo, address: e.target.value})} error={errors.address} />
                            </div>
                            
                            {/* Pincode & Address check for dealership too */}
                            <InputField name="pincode" label="Pincode" value={addressInfo.pincode} onChange={e => setAddressInfo({...addressInfo, pincode: e.target.value})} error={errors.pincode} />

                            <div className="md:col-span-2">
                                <InputField name="message" type="textarea" rows={2} label="Additional Message" value={dealerInfo.message} onChange={e => setDealerInfo({...dealerInfo, message: e.target.value})} />
                            </div>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-100">
                        <button 
                            type="submit" 
                            disabled={isSubmitting} 
                            className={`w-full py-4 rounded-xl text-white font-bold shadow-lg transition-all transform active:scale-95 flex items-center justify-center gap-2
                                ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Sending...
                                </>
                            ) : (
                                `Submit ${MODES.find(m => m.id === activeMode).label} Request`
                            )}
                        </button>
                        
                        <div aria-live="polite" className="sr-only">{status}</div>
                        {status && !isSubmitting && (
                            <p className={`text-center mt-4 font-medium ${status.includes("Success") ? "text-green-600" : "text-red-600"}`}>
                                {status}
                            </p>
                        )}
                    </div>

                </form>
            </div>
        </div>
      </div>
    </Layout>
  );
}