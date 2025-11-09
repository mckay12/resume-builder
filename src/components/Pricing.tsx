
import React, { useState } from 'react';

const pricingPlans = [
  {
    title: 'One Time Payment',
    price: '50ghs',
    benefits: 'Pay 50ghs and get your professional resume and cover letter.',
  },
  {
    title: 'Monthly Payment',
    price: '150ghs',
    benefits: 'Pay 150ghs and be able to use our services for a whole month with multiple downloads.',
  },
  {
    title: 'Yearly Payment',
    price: '200ghs',
    benefits: 'Pay 200ghs and be able to use our services for 1 year with multiple downloads.',
  },
];

const Pricing: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState(0);

  return (
    <section id="pricing" className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Take Your Job Search to the Next Level
          </h2>
        </div>
        <div className="grid lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={plan.title}
              onClick={() => setSelectedPlan(index)}
              className={`rounded-2xl p-8 cursor-pointer border-2 transition-all duration-300 ${
                selectedPlan === index
                  ? 'bg-blue-600 text-white border-blue-600 transform scale-105 shadow-2xl'
                  : 'bg-white text-gray-800 border-gray-200 hover:border-blue-400 hover:shadow-xl'
              }`}
            >
              <h3 className="text-xl font-semibold">{plan.title}</h3>
              <p className={`text-5xl font-bold my-6 ${selectedPlan === index ? 'text-white' : 'text-gray-900'}`}>{plan.price}</p>
              <div>
                <p className="font-semibold mb-2">Benefits:</p>
                <p className={`${selectedPlan === index ? 'text-blue-100' : 'text-gray-600'}`}>
                  {plan.benefits}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <button className="px-10 py-4 bg-sky-100 text-blue-600 font-bold rounded-lg hover:bg-sky-200 transition-colors duration-300">
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
