import verses from "../verses";

export default function TopicPage({ params }: any) {
  const { topic } = params;

  // Filter verses by topic (tag)
  const filteredVerses = verses.filter(v =>
    v.tags.includes(topic)
  );

  return (
    <div>
      <h1>{topic}</h1>

      {filteredVerses.length === 0 && (
        <p>No verses found for this topic.</p>
      )}

      {filteredVerses.map(verse => (
        <div key={verse.id}>
          <strong>{verse.reference}</strong>
          <p>{verse.text}</p>

          <div>
            {verse.tags.map(tag => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
