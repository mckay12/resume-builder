import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Build Smarter <span className="text-blue-600">Resumes with AI</span>
        </h1>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Attach a job description, let ResuMate craft a tailored resume and cover letter that stand out to both recruiters and ATS systems.
        </p>
        <button className="mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-lg shadow-lg hover:bg-blue-700 transition-transform transform hover:scale-105 duration-300">
          Create your Resume
        </button>
      </div>
      <div className="container mx-auto px-6 mt-16 relative flex justify-center h-[400px] md:h-[550px]">
        <div className="relative w-full max-w-4xl h-full">
            
            <div className="absolute top-[20%] -left-4 md:top-[25%] md:-left-16 z-30">
                <div className="bg-emerald-500 text-white px-4 py-3 rounded-xl shadow-2xl">
                    <p className="font-bold text-lg">Get the job</p>
                    <p className="text-2xl font-extrabold">2x faster</p>
                </div>
                <svg width="60" height="60" viewBox="0 0 100 100" className="absolute left-1/2 -translate-x-1/2 mt-2 text-emerald-500 -rotate-12">
                    <path d="M 50,90 C 50,70 70,60 80,40 S 60,10 50,10" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                    <path d="M 50,10 L 40,25 M 50,10 L 65,25" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                </svg>
            </div>
            
            <img 
              src="/assets/MacBook-Air-15.png" 
              alt="Laptop showing a resume" 
              className="absolute inset-0 w-full h-full object-contain z-20" 
            />

            <div className="absolute bottom-[30%] -right-8 md:bottom-[35%] md:-right-16 bg-white px-6 py-3 rounded-lg shadow-2xl flex items-center space-x-2 z-30 transform -rotate-6">
                <span className="text-blue-500 text-2xl">🪄</span>
                <span className="text-gray-700 font-semibold">Write with AI</span>
            </div>
            
            <img 
              src="/assets/Duct-Tape.png" 
              alt="ResuMate tape roll" 
              className="absolute bottom-[-20%] right-[-10%] md:bottom-[-10%] md:right-[5%] w-60 md:w-80 z-10" 
            />
        </div>
      </div>
    </section>
  );
};

export default Hero;
