
import React from 'react';

const Cta: React.FC = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="bg-sky-100 rounded-3xl p-10 md:p-20 text-center relative overflow-hidden">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">
            Let's Land Your Dream <br /> Job Together
          </h2>
          <button className="mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300">
            Create your Resume
          </button>
           <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-full max-w-xl opacity-50">
                <img src="/assets/cta-resume.png"  alt="Resume snippets" className="w-full" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
