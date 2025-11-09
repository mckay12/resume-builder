
import React from 'react';

interface FeatureCardProps {
  title: string;
  description: string;
  bgColor: string;
  children: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, bgColor, children }) => (
  <div className={`rounded-3xl p-8 h-full flex flex-col ${bgColor}`}>
    <div className="flex-grow">
      <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      <p className="mt-3 text-gray-600">{description}</p>
    </div>
    <div className="mt-8 h-48 flex items-center justify-center bg-white/50 rounded-2xl overflow-hidden">
      {children}
    </div>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Transform your experience into a <br/> resume that gets you hired
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <FeatureCard title="Professional templates" description="Make a lasting impression with templates proven to get more interviews, crafted to combine style, clarity, and career-winning precision." bgColor="bg-sky-100">
            <img src="/assets/3-resume.png"  className="object-cover w-full h-full" alt="Resume template example"/>
          </FeatureCard>
          <FeatureCard title="Instant Cover Letters" description="Input your job title, company name with the job description. We'll create a personalized cover letter using your resume — ready in under 2 minutes and crafted to impress recruiters." bgColor="bg-emerald-100">
             <img src="/assets/cover-letter.png"  className="object-cover w-full h-full" alt="Cover letter example"/>
          </FeatureCard>
          <FeatureCard title="Write Smarter with AI" description="Instantly generate a professional summary that sells your story in seconds." bgColor="bg-amber-100">
            <div className="w-full p-4">
              <div className="bg-white p-3 rounded-lg shadow">
                <p className="text-gray-400 text-sm">What have you achieve in your career...</p>
              </div>
              <button className="mt-3 flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                <span>🪄</span>
                <span>Write with AI</span>
              </button>
            </div>
          </FeatureCard>
          <FeatureCard title="Import Your Resume" description="Upload your existing resume and use our AI enhance to reformat and optimize it instantly." bgColor="bg-purple-100">
            <div className="w-full h-full border-2 border-dashed border-gray-400 rounded-xl flex flex-col items-center justify-center p-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 15l-3-3m0 0l3-3m-3 3h12" />
              </svg>
              <p className="mt-2 text-gray-600 text-sm">Drag and drop a file here</p>
              <button className="mt-3 bg-sky-200 text-blue-700 px-4 py-1.5 rounded-lg text-sm font-semibold">
                Browse
              </button>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
};

export default Features;
