import Layout from "../components/Layout";
import Link from "next/link";
import { useState } from "react";
import categories from "../data/categories.json"; // Import categories for the dropdown

export default function ContactPage() {
  const initialState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "India", // Default value
    state: "",
    city: "",
    pincode: "",
    category: "",
    message: "",
  };
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: null });
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!form.firstName) newErrors.firstName = "First name is required";
    if (!form.lastName) newErrors.lastName = "Last name is required";
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!form.phone) {
      newErrors.phone = "Contact number is required";
    } else if (!/^\d{10}$/.test(form.phone)) {
      newErrors.phone = "Must be a 10-digit phone number";
    }
    if (!form.country) newErrors.country = "Country is required";
    if (!form.state) newErrors.state = "State is required";
    if (!form.city) newErrors.city = "City is required";
    if (!form.pincode) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(form.pincode)) {
      newErrors.pincode = "Must be a 6-digit pincode";
    }
    if (!form.category) newErrors.category = "Please select a category";
    if (!form.message) newErrors.message = "Message is required";
    
    setErrors(newErrors);
    // Return true if there are no errors
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("");
    
    // Validate the form
    if (!validateForm()) {
      setStatus("Please correct the errors in the form.");
      return;
    }

    setStatus("Sending...");

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (res.ok) {
        setStatus("Message sent successfully!");
        setForm(initialState); // Clear form
        setErrors({});
      } else {
        setStatus(`Error: ${data.message}`);
      }
    } catch (error) {
      setStatus("Error: Could not send message. Please try again.");
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto py-16 px-6">
        <section className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="p-8 rounded-lg text-center" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <h2 className="text-2xl font-bold mb-4">Talk to Us</h2>
            <div className="space-y-3">
              <p><span className="font-semibold w-32 inline-block">For Sales:</span> <a href="tel:+919876543210" className="hover:underline" style={{ color: 'var(--color-primary)' }}>+91 89194 86930</a></p>
              <p><span className="font-semibold w-32 inline-block">For Service:</span> <a href="tel:+919876543211" className="hover:underline" style={{ color: 'var(--color-primary)' }}>+91 89194 86930</a></p>
              <p><span className="font-semibold w-32 inline-block">For Enquiries:</span> <a href="mailto:support@athala.com" className="hover:underline" style={{ color: 'var(--color-primary)' }}>athalaindustrialpvtltd@gmail.com</a></p>
            </div>
          </div>
          <div className="p-8 rounded-lg text-center" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
            <h2 className="text-2xl font-bold mb-4 text-center">Locate Us</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/customer-care" className="block p-4 text-center rounded-md bg-white hover:shadow-lg transition">
                <img src="/icons/customer-care.png" alt="Customer Care" className="w-12 h-12 mx-auto mb-2" />
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>Customer Care</span>
              </Link>
              <Link href="/store-locator" className="block p-4 text-center rounded-md bg-white hover:shadow-lg transition">
                <img src="/icons/store-locator.png" alt="Store Locator" className="w-12 h-12 mx-auto mb-2" />
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>Store Locator</span>
              </Link>
            </div>
          </div>
        </section>

        {/* "We are here for you" Form Section */}
        <section className="p-8 rounded-lg shadow-lg" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">We are here for you</h2>
            <p className="mt-2" style={{ color: 'var(--color-text-secondary)' }}>Please fill out the form below and we will get back to you.</p>
          </div>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto" noValidate>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name*" className="bg-white rounded p-3 w-full" />
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name*" className="bg-white rounded p-3 w-full" />
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email ID*" className="bg-white rounded p-3 w-full" />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Contact Number*" className="bg-white rounded p-3 w-full" />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <input type="text" name="country" value={form.country} onChange={handleChange} placeholder="Country*" className="bg-white rounded p-3 w-full" />
                {errors.country && <p className="text-red-500 text-sm mt-1">{errors.country}</p>}
              </div>
              <div>
                <input type="text" name="state" value={form.state} onChange={handleChange} placeholder="State*" className="bg-white rounded p-3 w-full" />
                {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <input type="text" name="city" value={form.city} onChange={handleChange} placeholder="City*" className="bg-white rounded p-3 w-full" />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
              </div>
              <div>
                <input type="text" name="pincode" value={form.pincode} onChange={handleChange} placeholder="Pincode*" className="bg-white rounded p-3 w-full" />
                {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode}</p>}
              </div>
            </div>
            <div className="mb-4">
              <select name="category" value={form.category} onChange={handleChange} className="bg-white rounded p-3 w-full">
                <option value="">Select Product Category*</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>
            <div className="mb-6">
              <textarea name="message" value={form.message} onChange={handleChange} placeholder="Your Message*" className="bg-white rounded p-3 w-full h-32" />
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>
            <div className="text-center">
              <button type="submit" className="text-white font-bold py-3 px-8 rounded transition duration-300" style={{ backgroundColor: 'var(--color-accent)' }} disabled={status === "Sending..."}>
                {status === "Sending..." ? "Submitting..." : "Submit"}
              </button>
            </div>
            {status && <p className="text-center mt-4">{status}</p>}
          </form>
        </section>
      </div>
    </Layout>
  );
}