import React from "react";

export default function CourseOverview({
  title = "Web Dev Cohort - Live 1.0",
  description = "Master full-stack web development with Web Dev Cohort - Live 1.0. Learn HTML, CSS, JS, React, Next.js, Node, Docker, databases like MongoDB/PostgreSQL, DevOps with AWS (ECR, EC2, CloudFront), modern workflows like Turbo Repo, TypeScript, and GitHub CI/CD."
}) {
  return (
    <div className="mb-10">
      <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight">
        {title}
      </h1>
      <p className="text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
        {description}
      </p>
    </div>
  );
}

