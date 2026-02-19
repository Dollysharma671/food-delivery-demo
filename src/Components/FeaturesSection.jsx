import React from "react";
import { Truck, CreditCard, Salad } from "lucide-react";

const Features = () => {
  return (
    <section className="bg-orange-50 py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-center">
        
        <div>
          <Truck className="mx-auto text-orange-500" size={40} />
          <h3 className="text-xl font-semibold mt-4">Fast Delivery</h3>
          <p className="mt-2 text-gray-600">Get your food delivered in 30 minutes.</p>
        </div>

        <div>
          <Salad className="mx-auto text-orange-500" size={40} />
          <h3 className="text-xl font-semibold mt-4">Fresh Food</h3>
          <p className="mt-2 text-gray-600">Healthy and hygienic meals every time.</p>
        </div>

        <div>
          <CreditCard className="mx-auto text-orange-500" size={40} />
          <h3 className="text-xl font-semibold mt-4">Easy Payment</h3>
          <p className="mt-2 text-gray-600">Multiple secure payment options.</p>
        </div>

      </div>
    </section>
  );
};

export default Features;
