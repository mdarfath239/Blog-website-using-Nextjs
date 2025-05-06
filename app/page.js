"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle } from "react-icons/fa";
import Typed from "typed.js";

export default function Home() {
  const el = useRef(null);

  useEffect(() => {
    if (!el.current) return;

    const typed = new Typed(el.current, {
      strings: [
        "Full Stack Developer",
        "React Developer",
        "Next.js Expert",
        "UI/UX Designer",
        "MERN Stack Developer",
      ],
      typeSpeed: 50,
      backSpeed: 30,
      loop: true,
      backDelay: 1000,
      startDelay: 500,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <main>
      <section className="container px-4 py-10 mx-auto lg:h-128 lg:space-x-8 lg:flex lg:items-center">
        <div className="w-full text-center lg:text-left lg:w-1/2 lg:-mt-8">
          <h1 className="text-3xl leading-tight text-gray-800 dark:text-gray-200 md:text-4xl lg:max-w-xl">
            Hi, I&#39;m <span className="font-semibold">Mohammed Arfath</span>
            <br />
            <span className="inline-block">I&#39;m a </span>{" "}
            <span className="font-semibold text-blue-600">
              <span ref={el}></span>
            </span>
          </h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            Open source Tailwind UI components and templates to{" "}
            <br className="hidden lg:block" /> bootstrap your new apps, projects
            or landing sites!
          </p>
          <div className="mt-6 bg-transparent border rounded-lg dark:border-gray-700 lg:w-2/3 focus-within:border-primary focus-within:ring focus-within:ring-primary dark:focus-within:border-primary focus-within:ring-opacity-20">
            <form
              action="https://www.creative-tim.com/twcomponents/search"
              className="flex flex-wrap justify-between md:flex-row"
            >
              <input
                type="search"
                name="query"
                placeholder="Search Components"
                required
                className="flex-1 h-10 px-4 m-1 text-gray-700 placeholder-gray-400 bg-transparent border-none appearance-none lg:h-12 dark:text-gray-200 focus:outline-none focus:placeholder-transparent focus:ring-0"
              />
              <button
                type="submit"
                className="flex items-center justify-center w-full p-2 m-1 text-white transition-colors duration-300 transform rounded-lg lg:w-12 lg:h-12 lg:p-0 bg-primary hover:bg-primary/70 focus:outline-none focus:bg-primary/70"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="w-full mt-4 lg:mt-0 lg:w-1/2">
          <Image
            src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg"
            alt="tailwind css components"
            className="w-full h-full max-w-md mx-auto"
            width={500}
            height={500}
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container px-4 py-16 mx-auto">
        <h2 className="text-4xl font-extrabold text-center  mb-12">
          Choose Your Plan
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Free Plan */}
          <div className="p-8 bg-gradient-to-r from-blue-100 to-blue-200 border rounded-lg shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105">
            <h3 className="text-2xl font-bold text-blue-800">Free</h3>
            <p className="mt-4 text-gray-700">
              Perfect for individuals starting out.
            </p>
            <p className="mt-6 text-5xl font-extrabold text-blue-800">$0</p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" /> Basic Features
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" /> Community
                Support
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-blue-500 mr-2" /> Limited Access
              </li>
            </ul>
            <button className="w-full px-4 py-2 mt-8 text-white bg-blue-500 rounded-lg hover:bg-blue-600">
              Get Started
            </button>
          </div>

          {/* Pro Plan */}
          <div className="p-8 bg-gradient-to-r from-green-100 to-green-200 border rounded-lg shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105">
            <h3 className="text-2xl font-bold text-green-800">Pro</h3>
            <p className="mt-4 text-gray-700">
              Ideal for professionals and small teams.
            </p>
            <p className="mt-6 text-5xl font-extrabold text-green-800">$20</p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" /> All Free
                Features
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" /> Priority
                Support
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-green-500 mr-2" /> Unlimited
                Access
              </li>
            </ul>
            <button className="w-full px-4 py-2 mt-8 text-white bg-green-500 rounded-lg hover:bg-green-600">
              Upgrade Now
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="p-8 bg-gradient-to-r from-purple-100 to-purple-200 border rounded-lg shadow-lg hover:shadow-2xl transition-transform transform hover:scale-105">
            <h3 className="text-2xl font-bold text-purple-800">Enterprise</h3>
            <p className="mt-4 text-gray-700">
              Best for large organizations and enterprises.
            </p>
            <p className="mt-6 text-5xl font-extrabold text-purple-800">$50</p>
            <ul className="mt-6 space-y-3 text-gray-700">
              <li className="flex items-center">
                <FaCheckCircle className="text-purple-500 mr-2" /> All Pro
                Features
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-purple-500 mr-2" /> Dedicated
                Support
              </li>
              <li className="flex items-center">
                <FaCheckCircle className="text-purple-500 mr-2" /> Custom
                Solutions
              </li>
            </ul>
            <button className="w-full px-4 py-2 mt-8 text-white bg-purple-500 rounded-lg hover:bg-purple-600">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="container px-4 py-16 mx-auto">
        <h2 className="text-4xl font-extrabold text-center  mb-12">
          Latest Blog Posts
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Blog Post 1 */}
          <div className="overflow-hidden  rounded-lg shadow-lg hover:shadow-2xl transition-shadow transform hover:scale-105 duration-300">
            <img
              src="https://images.pexels.com/photos/2653362/pexels-photo-2653362.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt=""
              className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold ">How to Use Tailwind CSS</h3>
              <p className="mt-4 ">
                Learn how to build modern, responsive websites using Tailwind
                CSS in this comprehensive guide.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-blue-500 hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>

          {/* Blog Post 2 */}
          <div className="overflow-hidden  rounded-lg shadow-lg hover:shadow-2xl transition-shadow transform hover:scale-105 duration-300">
            <img
              src="https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?cs=srgb&dl=pexels-kevin-ku-92347-577585.jpg&fm=jpg&_gl=1*10f8b4x*_ga*NDczMTg4NzE0LjE3MTQ2NTQ2OTY.*_ga_8JE65Q40S6*MTc0NjQzMDM5My4xMC4xLjE3NDY0MzAzOTguMC4wLjA."
              alt=""
              className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold ">Next.js for Beginners</h3>
              <p className="mt-4 ">
                A beginner-friendly introduction to building server-rendered
                React applications with Next.js.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-blue-500 hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>

          {/* Blog Post 3 */}
          <div className="overflow-hidden  rounded-lg shadow-lg hover:shadow-2xl transition-shadow transform hover:scale-105 duration-300">
            <img
              src="https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt=""
              className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold ">Deploying with Vercel</h3>
              <p className="mt-4 ">
                Step-by-step instructions on deploying your Next.js application
                to Vercel for free.
              </p>
              <a
                href="#"
                className="inline-block mt-4 text-blue-500 hover:underline"
              >
                Read More →
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto text-center">
          <p className="text-lg font-semibold">
            © 2025 My Blog. All rights reserved.
          </p>
          <div className="mt-4">
            <Link href="/" className="text-blue-400 hover:underline mx-2">
              Home
            </Link>
            <Link href="/about" className="text-blue-400 hover:underline mx-2">
              About
            </Link>
            <Link
              href="/contact"
              className="text-blue-400 hover:underline mx-2"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
