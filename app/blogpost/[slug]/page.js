import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import rehypeDocument from "rehype-document";
import rehypeFormat from "rehype-format";
import rehypeStringify from "rehype-stringify";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { transformerCopyButton } from '@rehype-pretty/transformers'
import rehypePrettyCode from "rehype-pretty-code";

export default async function Page({ params }) {
  const { slug } = params;

  if (!slug) {
    return notFound();
  }

  try {
    // Get the file path
    const filePath = path.join(process.cwd(), "content", `${slug}.md`);

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      console.error(`File not found: ${filePath}`);
      return notFound();
    }

    // Read the markdown file
    const fileContents = fs.readFileSync(filePath, "utf8");

    // Parse the markdown
    const { data, content } = matter(fileContents);

    // Format date consistently
    const formattedDate = data.date
      ? new Date(data.date).toISOString().split("T")[0]
      : "";

    // Process the markdown content
    const processedContent = await unified()
      .use(remarkParse)
      .use(remarkRehype)
      .use(rehypePrettyCode, {
        theme: "github-dark",
        transformers: [
          transformerCopyButton({
            visibility: 'always',
            feedbackDuration: 3_000,
          }),
        ],
      })
      .use(rehypeDocument)
      .use(rehypeFormat)
      .use(rehypeStringify)
      .process(content);

    // Convert to string
    const htmlContent = processedContent.toString();

    return (
      <article className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">
            {data.title}
          </h1>
          <div className="flex flex-col gap-2">
            <p className="text-gray-600 dark:text-gray-400">
              <span className="font-semibold">Author:</span> {data.author}
            </p>
            {formattedDate && (
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-semibold">Date:</span> {formattedDate}
              </p>
            )}
            {data.description && (
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-semibold">Description:</span>{" "}
                {data.description}
              </p>
            )}
          </div>
        </header>

        <div
          className="prose prose-lg dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </article>
    );
  } catch (error) {
    console.error("Error loading blog post:", error);
    return notFound();
  }
}
