
import React, { useState } from 'react';
import { ChevronDownIcon } from '../icons/ChevronDownIcon';

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem: React.FC<FaqItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 py-6">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800 focus:outline-none"
      >
        <span className={isOpen ? 'text-blue-600' : ''}>{question}</span>
        <ChevronDownIcon
          className={`w-6 h-6 transition-transform duration-300 ${isOpen ? 'transform rotate-180 text-blue-600' : 'text-gray-500'}`}
        />
      </button>
      <div
        className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <div className="overflow-hidden">
          <p className="pt-4 text-gray-600">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
};

const faqData = [
    {
        question: "What is the main purpose of a resume builder?",
        answer: "Build a professional resume in minutes — no design skills needed. Our AI Resume Builder organizes your experience, skills, and education effortlessly, and offers industry-tailored templates to match your goals. From construction to corporate, we make sure your resume fits the job perfectly."
    },
    {
        question: "What are the advantages of using a resume builder tool?",
        answer: "A resume builder saves time, ensures a professional format, helps you include all necessary information, and provides templates designed to pass through Applicant Tracking Systems (ATS)."
    },
    {
        question: "Is my information secure and compliant with data privacy laws?",
        answer: "Yes, we take data security very seriously. All your personal information is encrypted and stored securely. We are fully compliant with major data privacy laws like GDPR and CCPA."
    },
    {
        question: "What is an AI resume builder?",
        answer: "An AI resume builder uses artificial intelligence to help you write and format your resume. It can suggest powerful phrases, check for errors, and tailor your resume to specific job descriptions, increasing your chances of getting an interview."
    },
    {
        question: "What is the difference between a CV and a resume?",
        answer: "A resume is a concise one or two-page summary of your skills, experience, and education. A Curriculum Vitae (CV) is more detailed and can be longer, often including publications, research, and other academic achievements."
    }
];

const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-gray-50">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>
        <div>
          {faqData.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
