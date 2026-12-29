# Image slots

Which image goes on which page, in which component, and at what size. Read this before adding or replacing an image.

- **Every slot, one per row:** [image-slots.csv](image-slots.csv). Regenerated on 2026-12-28 after the Babu88 images were added.
- **Image paths:** `src/constants/images.ts`. Components use `IMAGES.x` and never contain a path.
- **Files:** `public/images`.

## Which images may be used

Use only images we made, or have a licence or written permission for. Record the source in the pull request.

The Babu88 images (`banners`, `home`, `icons`, the `.webp` files in `games` and `promotions`) were added on 2026-12-28. The project owner said they are on the Babu88 developer team and this is an internal project. No written permission has been seen. Before this goes public, get it in writing (T-19) from Babu88, and check that it covers the players, the ambassador and each game provider's artwork.

Not added, as we have no files: team and ambassador marks for the footer, and payment, GamCare and app-download pictures. The footer shows initials for teams and ambassadors; to add a mark, put it in `public/images`, add it to `IMAGES`, and set `logo` in `src/constants/site.ts` (80x80, transparent). Use the GamCare mark only with GamCare's permission.

## Slots by page

| Page                                            | Section                                 | Component                             | Image list to edit                                  | Size to supply                           |
| ----------------------------------------------- | --------------------------------------- | ------------------------------------- | --------------------------------------------------- | ---------------------------------------- |
| All                                             | Logo                                    | `Logo`                                | `IMAGES.logo`, `IMAGES.logoOnDark`                  | SVG, 746x122                             |
| All                                             | Menu hover popup                        | `MainNav`                             | `navLinks.ts`, `games.ts`                           | Uses the game, VIP and reward images     |
| Home                                            | Top slider                              | `BannerSlider` > `PictureLink`        | `features/home/data/banners.ts` (`banners`)         | 1920x380                                 |
| Home                                            | Rounded middle slider                   | `BannerSlider` > `Banner`             | `features/home/data/banners.ts` (`features`)        | 1280x800, transparent                    |
| Home                                            | Hot games                               | `HotGames` > `GameCard`               | `constants/games.ts` (games with `tag: 'hot'`)      | 1280x800                                 |
| Home                                            | Join strip, ambassador, two promo cards | `JoinSteps`, `HomePage`, `PromoCards` | `IMAGES.home`                                       | See the CSV                              |
| Home                                            | Phones                                  | `PhoneSection`                        | `PhoneSection.tsx`                                  | Uses the logo, game, VIP and gift images |
| Games and each category                         | Banner and pill button                  | `GameBrowser`                         | `constants/games.ts` (`gameCategories`)             | 1920x400, SVG icon                       |
| Games and each category                         | Game cards                              | `GameGrid` > `GameCard`               | `constants/providerGames.ts`                        | 600x400 or square                        |
| Promotions                                      | Bonus offers                            | `PictureLink`                         | `features/promotions/data/promotions.ts` (`offers`) | 1080x400                                 |
| Promotions                                      | Cards                                   | `PromotionsPage`                      | `features/promotions/data/promotions.ts`            | 1600x800                                 |
| Cricket Pass, Referral, VIP, Affiliate, Rewards | Band at the top                         | `PageHero`                            | The page file (`image={IMAGES.pages.x}`)            | 1280x800, transparent                    |
| VIP                                             | Tier badges                             | `VipPage`                             | `IMAGES.vip`                                        | 400x400, transparent                     |
| Rewards, Profile                                | Items                                   | `RewardsPage`, `ProfilePage`          | `IMAGES.rewards`                                    | 1280x800                                 |
| Lottery                                         | Today's ticket                          | `LotteryPage`                         | `IMAGES.pages.ticket`                               | 1280x800, transparent                    |

Matches, Daily wheel, Login and the information pages have no images of their own. Register shows the left 750x240 of `IMAGES.home.register`, so keep the title and person there, and a flag from `IMAGES.flags` beside the currency. The footer has only the logo.

## How images are cropped

- **Provider game pictures** are shown whole over a blurred copy (`whole` on `GameCard`), as their title is drawn on them. The hover popup crops them to 4:5.
- **Our own cricket game pictures** are cropped: 8:5 on the home page, square on game pages, 4:5 in the popup.
- **Game page banners** fill the whole width and lose their left side on phones. Keep the left third dark for the text.
- **Pictures with text on them** (`PictureLink`) are never cropped. Their text stays English in every language, so give a matching `alt`.
- **Promotions cards** crop to 2:1.
- There are no separate phone versions. The same file is used at every width.

The sizes are recommendations. SVG is fine at any size. For photos use WebP, ideally under 200 kB.

## Add or replace an image

**Replace one:** save the new file in the same folder. If its name or type changes, update its line in `images.ts`. Some files are used in several places, so check the CSV first.

**Add a game:**

1. Save the picture as WebP in `public/images/games/<category>/`, named after the game: `Fortune Gems 2` is `fortune-gems-2.webp`.
2. Add `[category, name, tag]` to `src/constants/providerGames.ts`.

The menu popup (first 12), category page and, for `tag: 'hot'`, the home page pick it up. Games with a `name` are treated as samples that can't be played yet.

**Check it:** run `npm run typecheck` and `npm run build`, then look at the page in light and dark, at phone and desktop width.
