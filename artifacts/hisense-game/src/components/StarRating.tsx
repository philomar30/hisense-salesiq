import { Star } from "lucide-react";

interface StarRatingProps {
  score: number;
  total: number;
}

export function StarRating({ score, total }: StarRatingProps) {
  const percentage = score / total;
  let stars = 1;
  if (percentage >= 0.9) stars = 3;
  else if (percentage >= 0.7) stars = 2;

  return (
    <div className="flex gap-2 justify-center">
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          className={`w-12 h-12 star-rating ${
            i <= stars
              ? "fill-yellow-400 text-yellow-400"
              : "text-gray-600 fill-gray-800"
          }`}
          style={{ animationDelay: `${(i - 1) * 0.2}s` }}
        />
      ))}
    </div>
  );
}
