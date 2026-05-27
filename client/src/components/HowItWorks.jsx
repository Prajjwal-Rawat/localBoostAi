import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import {
  FiCheckCircle,
  FiTool,
  FiUsers,
  FiBarChart2,
  FiStar,
} from 'react-icons/fi';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
  {
    step: 1,
    title: 'Post Your Requirement',
    description:
      'Tell us what service you need with details, budget, and location',
    icon: FiTool,
  },
  {
    step: 2,
    title: 'Get Vendor Bids',
    description:
      'Local vendors review and send you competitive offers',
    icon: FiUsers,
  },
  {
    step: 3,
    title: 'Compare & Choose',
    description:
      'Compare pricing, ratings, and choose the best vendor',
    icon: FiBarChart2,
  },
  {
    step: 4,
    title: 'Get It Done',
    description:
      'Service completed and ready to review vendor',
    icon: FiStar,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.fromTo(
      '.step-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-white to-blue-50 relative overflow-hidden"
    >
      {/* background blur */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

      <div className="max-w-6xl mx-auto px-4">

        {/* TITLE */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          How It Works
        </h2>

        {/* TIMELINE */}
        <div className="relative grid md:grid-cols-4 gap-10">

          {/* connecting line (desktop only) */}
          <div className="hidden md:block absolute top-10 left-0 right-0 h-[2px] bg-blue-100 z-0"></div>

          {steps.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.step}
                className="step-card relative z-10 flex flex-col items-center text-center"
              >

                {/* ICON CIRCLE */}
                <div className="w-20 h-20 bg-white shadow-lg border rounded-full flex items-center justify-center mb-5 hover:scale-110 transition">
                  <Icon size={28} className="text-blue-600" />
                </div>

                {/* STEP NUMBER */}
                <div className="text-xs font-bold text-blue-600 mb-2">
                  STEP {item.step}
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="text-sm text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA BOTTOM */}
        <div className="text-center mt-16">
          <p className="text-gray-600">
            Start using the platform in under 2 minutes 🚀
          </p>
        </div>

      </div>
    </section>
  );
}