# AI Context

## Color themes

The shared notebook palette is defined with CSS variables in `app/globals.css` and mapped to Tailwind color tokens in `tailwind.config.ts`. `ThemeProvider` stores the light, dark, or system preference in local storage; the root layout applies the saved appearance before the page paints. Keep the initial preference light and use the shared theme tokens for new UI colors. The header's `ThemeToggle` includes a circular view transition and respects reduced-motion settings.

## Homepage professional section

`app/page.tsx` places `ProfessionalSection` directly after the hero and before projects. Keep its brief summary grounded in the local CV at `public/images/ChamreunVira_Full_Stack_Developer_Intern.pdf`; the section component lives in `components/sections/ProfessionalSection.tsx`.

Homepage sections use `py-24` for consistent vertical spacing. The interactive career and education timeline lives in `components/sections/JourneySection.tsx`.

## Project gallery lightbox

The project details route at `app/projects/[slug]/page.tsx` renders the reusable `ImageLightbox` component from `components/ui/ImageLightbox.tsx` for each project's screenshot gallery.

`ImageLightbox` owns the gallery image buttons and full-screen viewer state. It opens the selected real image from `Project.gallery`, preserves its aspect ratio with `object-contain`, and uses `next/image` with the original local asset (`unoptimized`, `quality={100}`) in the lightbox. The viewer supports previous/next controls, wrapping navigation, `ArrowLeft`, `ArrowRight`, `Escape`, a close button, backdrop-click closing, body scroll locking, focus on open, and short opacity transitions.

Gallery image sources and captions continue to be defined by the shared `GalleryImage` type in `data/portfolioData.ts`. Add or update gallery entries there; the lightbox does not require per-project changes.
