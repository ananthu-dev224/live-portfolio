"use client";

import {
  StaggerContainer,
  StaggerItem,
  SectionHeading,
} from "@/components/AnimatedSection";

const experiences = [
  {
    role: "Founder & Solutions Lead",
    company: "Enovix Tech",
    duration: "January 2026 – Present",
    type: "Software Consultancy",
    contributions: [
      "Leading a software engineering team to deliver end-to-end client engagements from technical discovery through launch.",
      "Owning client partnerships, requirement scoping, architecture decisions, and stakeholder communication.",
      "Driving business development, positioning, and client acquisition to build lasting commercial relationships.",
      "Overseeing delivery operations — sprint planning, execution timelines, quality assurance, and team coordination.",
      "Delivering production web, mobile, and AI-enabled software tailored to real business workflows and growth goals.",
    ],
    stack: ["Solutions Architecture", "AI Integration", "Client Advisory", "Delivery Leadership", "Business Development", "Product Strategy"],
  },
  {
    role: "Software Engineer",
    company: "Onbyz",
    duration: "January 2026 – September 2026",
    type: "Full-time",
    contributions: [
      "Engineered and maintained scalable service-based web applications built for reliability and growth.",
      "Architected dynamic, content-driven platforms with headless CMS workflows to streamline business operations.",
      "Delivered production-ready features, optimized performance, and upheld high engineering standards across releases.",
    ],
    stack: ["JavaScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "SQL", "Sanity CMS"],
  },
  {
    role: "Web Developer",
    company: "Trusttech IT Solutions",
    duration: "April 2025 – January 2026",
    type: "Full-time",
    contributions: [
      "Managed and modernized Forex trading product websites across multiple client accounts.",
      "Led frontend development to deliver responsive, high-performance user experiences.",
      "Implemented technical SEO and speed optimizations to strengthen organic reach and conversion.",
    ],
    stack: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
  },
];

const Work = () => {
  return (
    <div
      id="work"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-[12%] py-20 scroll-mt-20"
    >
      <SectionHeading
        label="Track Record"
        title="Experience"
        description="From engineering production software in fast-paced product teams to founding and leading a consultancy delivering end-to-end client solutions."
        className="mb-16"
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="timeline-line hidden sm:block left-[7px]" />

        <StaggerContainer className="flex flex-col gap-10" stagger={0.15}>
          {experiences.map((exp, index) => (
            <StaggerItem key={index}>
              <div className="relative sm:pl-10">
                <div className="hidden sm:block absolute left-0 top-6 w-4 h-4 rounded-full bg-purple-600 border-4 border-white shadow-md z-10" />

                <div className="border border-gray-200 rounded-2xl p-6 sm:p-8 card-hover bg-white">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                    <div>
                      <h3 className="text-xl font-semibold font-ovo text-gray-800">
                        {exp.role}
                      </h3>
                      <p className="text-gray-500 font-ovo text-sm">
                        {exp.company} · {exp.type}
                      </p>
                    </div>
                    <span className="text-xs text-purple-700 bg-purple-50 border border-purple-200 rounded-full px-4 py-1.5 w-fit font-ovo">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="flex flex-col gap-2.5 mb-6">
                    {exp.contributions.map((point, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-gray-600 font-ovo text-sm leading-relaxed"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs border border-gray-200 rounded-full px-3 py-1 text-gray-500 font-ovo bg-gray-50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
};

export default Work;
