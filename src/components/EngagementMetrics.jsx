import React, { useState, useEffect } from "react";
import { doc, getDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";
import { Heart } from "lucide-react";
import { div } from "motion/react-client";
import LikeOutline from "./iconComponents/LikeOutline";
import LikeFilled from "./iconComponents/LikeFilled";

export default function EngagementMetrics() {
  const [visits, setVisits] = useState(0);
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    const fetchAndIncrementMetrics = async () => {
      if (!db) {
        const storedVisits = Number(localStorage.getItem("portfolio_visits") || "0");
        const storedLikes = Number(localStorage.getItem("portfolio_likes") || "0");
        const alreadyLiked = localStorage.getItem("portfolio_liked") === "true";
        let nextVisits = storedVisits;

        if (!sessionStorage.getItem("visited")) {
          nextVisits = storedVisits + 1;
          localStorage.setItem("portfolio_visits", String(nextVisits));
          sessionStorage.setItem("visited", "true");
        }

        setVisits(nextVisits);
        setLikes(storedLikes);
        setHasLiked(alreadyLiked);
        return;
      }

      try {
        const docRef = doc(db, "metrics", "portfolio");

        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setVisits(docSnap.data().visits);
          setLikes(docSnap.data().likes);
        }

        if (!sessionStorage.getItem("visited")) {
          await updateDoc(docRef, {
            visits: increment(1),
          });
          setVisits((prev) => prev + 1);
          sessionStorage.setItem("visited", "true");
        }
      } catch (err) {
        console.warn("Unable to load metrics from Firestore — using local fallback.", err);
        const storedVisits = Number(localStorage.getItem("portfolio_visits") || "0");
        const storedLikes = Number(localStorage.getItem("portfolio_likes") || "0");
        let nextVisits = storedVisits;
        if (!sessionStorage.getItem("visited")) {
          nextVisits = storedVisits + 1;
          localStorage.setItem("portfolio_visits", String(nextVisits));
          sessionStorage.setItem("visited", "true");
        }
        setVisits(nextVisits);
        setLikes(storedLikes);
      }
    };

    fetchAndIncrementMetrics();
  }, []);

  const handleLike = async () => {
    if (hasLiked) return;

    if (!db) {
      const nextLikes = likes + 1;
      localStorage.setItem("portfolio_likes", String(nextLikes));
      localStorage.setItem("portfolio_liked", "true");
      setLikes(nextLikes);
      setHasLiked(true);
      return;
    }

    try {
      const docRef = doc(db, "metrics", "portfolio");

      await updateDoc(docRef, {
        likes: increment(1),
      });

      setLikes((prev) => prev + 1);
      setHasLiked(true);
    } catch (err) {
      console.warn("Unable to update likes in Firestore — saving locally.", err);
      const nextLikes = likes + 1;
      localStorage.setItem("portfolio_likes", String(nextLikes));
      localStorage.setItem("portfolio_liked", "true");
      setLikes(nextLikes);
      setHasLiked(true);
    }
  };

  return (
    // 'w-full justify-center' ensures it sits dead center on the page
    // 'flex-wrap' ensures it doesn't break on very small mobile screens
    <div className="flex lg:flex-row flex-col flex-wrap items-center justify-center gap-6 sm:gap-10 w-max rounded-full px-8 py-4 mx-auto lg:mb-12 mb-4">
      {/* Visit Counter (Inline) */}
      <div className="flex items-center gap-3">
        <p className="font-euclid font-medium text-black text-base uppercase">
          Visits
        </p>
        {/* translate-y-1 helps align the bottom of the Bebas font with the Euclid font */}
        <p className="font-bebas text-3xl sm:text-4xl text-black leading-none">
          {visits}
        </p>
      </div>

      {/* Subtle Vertical Divider */}
      <div className="hidden lg:block rounded-full w-px h-12 bg-black/80"></div>
      <div className="block lg:hidden rounded-full w-40 h-px bg-black/80"></div>

      {/* Like Button & Counter (Inline) */}
      <div className="flex lg:flex-row flex-col items-center lg:gap-4 gap-2">
        <button
          onClick={handleLike}
          disabled={hasLiked}
          className={`px-6 py-2 rounded-full text-base font-euclid uppercase transition-all duration-300 ${
            hasLiked
              ? "bg-violet-900/50 border border-violet-800/30 text-gray-300 cursor-not-allowed"
              : "bg-gradient-to-r from-violet-600 to-indigo-600 text-white border border-violet-500/20 hover:from-violet-500 hover:to-indigo-500 hover:scale-105 active:scale-95 hover:shadow-[0_0_25px_rgba(124,58,237,0.4)]"
          }`}
        >
          {hasLiked ? (
            <div className="flex gap-2">
              <p className="font-euclid">Liked</p>
              <LikeOutline width={22} height={22} color="#E5E7EB" stroke="#E5E7EB" strokeWidth={2} />
            </div>
          ) : (
            <div className="flex gap-2">
              <p className="font-euclid">Like Website</p>
              <LikeOutline width={22} height={22} color="transparent" stroke="white" strokeWidth={2} />
            </div>
          )}
        </button>
        <div className="font-euclid font-medium text-gray-600 text-sm">
          <div className="flex lg:flex-row flex-row-reverse items-center gap-3">
            <p className="font-bebas lg:text-3xl text-4xl text-black leading-none">
              {likes}
            </p>
            <p className="font-euclid font-medium text-black text-base uppercase">
              Likes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
