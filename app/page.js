import FeaturedSection from "@/components/FeaturedSection";
import NewsFeed from "@/components/NewsFeed";
import AdBanner from "@/components/AdBanner";

export default async function HomePage({ searchParams }) {
  const params = await searchParams;
  const cat = params?.cat || null;
  const q = params?.q || "";

  return (
    <>
      {/* Top leaderboard ad */}
      {!cat && !q && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-4">
          <AdBanner
            slot="top-leaderboard"
            format="auto"
            className="ad-container-leaderboard"
          />
        </div>
      )}

      {/* Featured section only on unfiltered home */}
      {!cat && !q && <FeaturedSection />}

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* News feed - keyed by filter to reset state on filter change */}
        <NewsFeed key={cat || q || "all"} category={cat} search={q} />
      </div>
    </>
  );
}
