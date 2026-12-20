# Barry Hammer's Film Reviews

A static GitHub Pages website backed by JSON data files for quick retrieval.

## Files Included
- `index.html`: Home page with the rotating 3-film banner (rotates every 5 seconds), search bar, and full film grid.
- `film.html`: Dedicated page for a single film showing its metadata, poster link, Twitter/X Review, spoiler-free review, spoiler-filled review, and a **Return to main page** button.
- `about.html`: About Barry page with clickable `mailto:sledgeh101@gmail.com` link and the Pixabay film projector illustration link.
- `style.css`: Classic editorial film-blog color scheme.
- `data/movies.json`: Structured film metadata (`id`, `title`, `year`, `runtime_minutes`, `genres`, `director`, `rating`).
- `data/reviews.json`: Full reviews (including `twitter_x_review`, `spoiler_free_review`, `spoiler_filled_review`, and poster image URLs).