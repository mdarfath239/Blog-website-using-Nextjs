import fs from "fs";
import matter from "gray-matter";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default async function Page() {
  // Read and process blog data
  const dircontent = fs.readdirSync("content", "utf-8");
  const blogs = dircontent.map((file) => {
    const filecontent = fs.readFileSync(`content/${file}`, "utf-8");
    const { data } = matter(filecontent);
    return data;
  });

  // Ensure unique keys by adding an index
  return (
    <div>
      <section className="container px-4 py-16 mx-auto">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">
          Latest Blog Posts
        </h2>
        <div className="grid gap-8 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <div
              key={`${blog.slug}-${index}`} // Ensure unique keys
              className="overflow-hidden  rounded-lg shadow-lg hover:shadow-2xl transition-shadow transform hover:scale-105 duration-300"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-56 object-cover transition-transform duration-300 hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold ">
                  {blog.title}
                </h3>
                <p className="mt-4 ">{blog.description}</p>
                <Link
                  href={`/blogpost/${blog.slug}`}
                  className={buttonVariants({ variant: "outline" })}
                >
                  Click here
                </Link>
              </div>
            </div>
          ))}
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
    </div>
  );
}
