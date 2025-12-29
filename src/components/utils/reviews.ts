export interface Review
{
    id: number;
    name: string;
    rating: number;
    comment: string;
    date: string;
}

const sampleNames = [
  "John D.", "Sarah M.", "Alex R.", "Emily K.", "Michael T.",
  "Laura S.", "David P.", "Nina L.", "Chris B.", "Olivia W."
];

const sampleComments = [
  "Great quality and fast shipping.",
  "Exactly as described. Very satisfied.",
  "Good value for the price.",
  "Works well so far. Would recommend.",
  "Exceeded my expectations.",
  "Decent product but packaging could be better.",
  "Amazing! Will buy again.",
  "Solid build and reliable performance.",
  "Not bad, but could be improved.",
  "Fantastic purchase. Highly recommended."
];

export function generateReviews(count: number = 4) : Review[]
{
    return Array.from({length: count})
    .map((_, i) =>({
        id: i + 1,
        name: sampleNames[Math.floor(Math.random() * sampleNames.length)],
        rating: Math.floor(Math.random() * 2) + 4,
        comment: sampleComments[Math.floor(Math.random() * sampleComments.length)],
        date: new Date(
            Date.now() - Math.floor(Math.random() * 60) * 86400000)
            .toISOString().split("T")[0]
    }));
}