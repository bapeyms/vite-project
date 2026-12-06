import './Stars.css'

interface StarProps {
    rating?: number;
}

export function Stars({ rating }: StarProps) {
    if (rating === undefined || rating == null)
        return null;

    const percent = Math.max(0, Math.min(100, (rating || 0) * 20));
    return (
        <span className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
            <span className="stars__empty">★★★★★</span>
            <span className="stars__fill" style={{ width: `${percent}%` }}>★★★★★</span>
        </span>
    );
}