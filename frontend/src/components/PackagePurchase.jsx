import { useState, useEffect } from 'react';
import paymentService from '../services/paymentService.js';
import PaymentCheckout from './PaymentCheckout.jsx';

/**
 * Package Purchase Component
 * 
 * Displays available packages and handles package purchases
 */
export default function PackagePurchase({ onPurchaseSuccess }) {
  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);
        const data = await paymentService.getPackages();
        setPackages(data.packages || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  const handlePurchase = async (packageId) => {
    try {
      setPurchasing(true);
      setError(null);
      const data = await paymentService.purchasePackage(packageId);
      setSelectedPackage({ ...data.package, ...data });
    } catch (err) {
      setError(err.message);
    } finally {
      setPurchasing(false);
    }
  };

  const handlePaymentSuccess = () => {
    setSelectedPackage(null);
    if (onPurchaseSuccess) {
      onPurchaseSuccess();
    }
  };

  const formatPrice = (price) => {
    return `$${(price / 100).toFixed(2)}`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (selectedPackage && selectedPackage.clientSecret) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Complete Package Purchase</h2>
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h3 className="text-xl font-semibold mb-2">{selectedPackage.name}</h3>
          <p className="text-gray-600 mb-4">{selectedPackage.description}</p>
          <div className="space-y-2 mb-6">
            <div className="flex justify-between">
              <span>Sessions:</span>
              <span className="font-semibold">{selectedPackage.numberOfSessions}</span>
            </div>
            <div className="flex justify-between">
              <span>Total Price:</span>
              <span className="font-semibold">{formatPrice(selectedPackage.amount)}</span>
            </div>
          </div>
          <PaymentCheckout
            amount={selectedPackage.amount}
            description={`Package: ${selectedPackage.name}`}
            onSuccess={handlePaymentSuccess}
            onError={(err) => setError(err.message)}
          />
        </div>
        <button
          onClick={() => setSelectedPackage(null)}
          className="text-blue-600 hover:text-blue-800"
        >
          ← Back to packages
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Purchase Session Packages</h2>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {packages.map((pkg) => (
          <div
            key={pkg._id}
            className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
            <p className="text-gray-600 mb-4">{pkg.description}</p>
            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span>Sessions:</span>
                <span className="font-semibold">{pkg.numberOfSessions}</span>
              </div>
              {pkg.discountPercent > 0 && (
                <div className="text-sm text-gray-500">
                  <span className="line-through">
                    {formatPrice(pkg.regularPricePerSession * pkg.numberOfSessions)}
                  </span>
                  <span className="ml-2 text-green-600 font-semibold">
                    {pkg.discountPercent}% off
                  </span>
                </div>
              )}
              <div className="text-2xl font-bold text-blue-600">
                {formatPrice(pkg.calculatedPrice || pkg.price)}
              </div>
            </div>
            <button
              onClick={() => handlePurchase(pkg._id)}
              disabled={purchasing}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {purchasing ? 'Processing...' : 'Purchase Package'}
            </button>
          </div>
        ))}
      </div>

      {packages.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No packages available at this time
        </div>
      )}
    </div>
  );
}





