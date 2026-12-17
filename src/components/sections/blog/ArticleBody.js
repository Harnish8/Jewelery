function Block({ block }) {
  if (block.type === "h") {
    return (
      <h2 className="text-2xl sm:text-3xl font-serif font-light text-[#1B4341] mt-12 mb-3 leading-tight">
        {block.text}
      </h2>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="my-5 space-y-3">
        {block.items.map((item) => (
          <li
            key={item}
            className="flex gap-3 text-base text-[#555] font-light leading-relaxed"
          >
            <span className="mt-3 w-1.5 h-1.5 rounded-full bg-[#1B4341] shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote className="my-12 border-l-2 border-[#1B4341] pl-6 py-1">
        <p className="text-xl sm:text-2xl font-serif italic text-[#1B4341] leading-snug">
          &ldquo;{block.text}&rdquo;
        </p>
      </blockquote>
    );
  }
  return (
    <p className="my-5 text-base sm:text-lg text-[#555] font-light leading-relaxed">
      {block.text}
    </p>
  );
}

export default function ArticleBody({ content }) {
  return (
    <div>
      {content.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}
