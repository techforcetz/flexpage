'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BecomeVendorForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    businessName: '',
    businessTin: '',
    bankAccountName: '',
    bankAccountNumber: '',
    mobileVendor: '',
    mobileNumber: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Function to get token directly from localStorage
  const getAuthToken = () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('authToken');
    }
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }
    
    if (!formData.businessTin.trim()) {
      newErrors.businessTin = 'Business TIN is required';
    }
    
    if (!formData.bankAccountName.trim()) {
      newErrors.bankAccountName = 'Bank account name is required';
    }
    
    if (!formData.bankAccountNumber.trim()) {
      newErrors.bankAccountNumber = 'Bank account number is required';
    } else if (!/^\d+$/.test(formData.bankAccountNumber)) {
      newErrors.bankAccountNumber = 'Bank account number must contain only numbers';
    }
    
    if (!formData.mobileVendor.trim()) {
      newErrors.mobileVendor = 'Mobile vendor is required';
    }
    
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = 'Mobile number is required';
    } else if (!/^\d+$/.test(formData.mobileNumber)) {
      newErrors.mobileNumber = 'Mobile number must contain only numbers';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsLoading(true);
    
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication required. Please login again.');
      }
      
      const response = await fetch('http://localhost:8080/api/v1/role/becomeVendor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        // Vendor registration successful
        alert('Vendor registration successful! You can now create products.');
        router.push('/dashboard/create-products'); // Redirect to create product page
      } else {
        // Handle server errors
        setErrors(prev => ({
          ...prev,
          server: data.message || 'Vendor registration failed. Please try again.'
        }));
      }
    } catch (error) {
      setErrors(prev => ({
        ...prev,
        server: error.message || 'Network error. Please try again.'
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Become a Vendor</h2>
        
        {errors.server && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {errors.server}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-1">
                Business Name *
              </label>
              <input
                type="text"
                id="businessName"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.businessName ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your business name"
              />
              {errors.businessName && (
                <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="businessTin" className="block text-sm font-medium text-gray-700 mb-1">
                Business TIN *
              </label>
              <input
                type="text"
                id="businessTin"
                name="businessTin"
                value={formData.businessTin}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  errors.businessTin ? 'border-red-500' : 'border-gray-300'
                }`}
                placeholder="Enter your business TIN"
              />
              {errors.businessTin && (
                <p className="mt-1 text-sm text-red-600">{errors.businessTin}</p>
              )}
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Bank Account Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="bankAccountName" className="block text-sm font-medium text-gray-700 mb-1">
                  Account Name *
                </label>
                <input
                  type="text"
                  id="bankAccountName"
                  name="bankAccountName"
                  value={formData.bankAccountName}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    errors.bankAccountName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter bank account name"
                />
                {errors.bankAccountName && (
                  <p className="mt-1 text-sm text-red-600">{errors.bankAccountName}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="bankAccountNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Account Number *
                </label>
                <input
                  type="text"
                  id="bankAccountNumber"
                  name="bankAccountNumber"
                  value={formData.bankAccountNumber}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    errors.bankAccountNumber ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter bank account number"
                />
                {errors.bankAccountNumber && (
                  <p className="mt-1 text-sm text-red-600">{errors.bankAccountNumber}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Mobile Money Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="mobileVendor" className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Vendor *
                </label>
                <select
                  id="mobileVendor"
                  name="mobileVendor"
                  value={formData.mobileVendor}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    errors.mobileVendor ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select mobile vendor</option>
                  <option value="MTN">MTN</option>
                  <option value="Airtel">Airtel</option>
                  <option value="Vodafone">Vodafone</option>
                  <option value="Tigo">Tigo</option>
                  <option value="Other">Other</option>
                </select>
                {errors.mobileVendor && (
                  <p className="mt-1 text-sm text-red-600">{errors.mobileVendor}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-1">
                  Mobile Number *
                </label>
                <input
                  type="text"
                  id="mobileNumber"
                  name="mobileNumber"
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    errors.mobileNumber ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Enter mobile number"
                />
                {errors.mobileNumber && (
                  <p className="mt-1 text-sm text-red-600">{errors.mobileNumber}</p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-between items-center pt-6">
            <button
              type="button"
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-800 font-medium"
            >
              Back
            </button>
            
            <button
              type="submit"
              disabled={isLoading}
              className={`px-6 py-2 rounded-md text-white font-medium ${
                isLoading ? 'bg-indigo-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'
              } focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2`}
            >
              {isLoading ? 'Processing...' : 'Become a Vendor'}
            </button>
          </div>
        </form>
        
        <p className="mt-6 text-center text-sm text-gray-600">
          By registering as a vendor, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}