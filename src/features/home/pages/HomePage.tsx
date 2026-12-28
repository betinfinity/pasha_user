import { useTranslation } from 'react-i18next';
import { Banner, BannerSlider, PictureLink } from '@/components/site';
import { IMAGES } from '@/constants/images';
import { HotGames } from '../components/HotGames';
import { JoinSteps } from '../components/JoinSteps';
import { MatchStrip } from '../components/MatchStrip';
import { Notice } from '../components/Notice';
import { PhoneSection } from '../components/PhoneSection';
import { PromoCards } from '../components/PromoCards';
import { banners, features } from '../data/banners';

export function HomePage() {
  const { t } = useTranslation('site');
  return (
    <div className="bg-surface">
      <h1 className="sr-only">Babu88</h1>
      <BannerSlider
        label={t('banner.label')}
        items={banners}
        renderItem={({ image, alt, to }) => (
          <PictureLink
            image={image}
            alt={alt}
            to={to}
            className="h-36 bg-board md:aspect-[1920/380] md:h-auto"
          />
        )}
      />
      <div className="wrap grid grid-cols-[minmax(0,1fr)] gap-6 pt-6">
        <Notice />
        <JoinSteps />
        <HotGames />
        <BannerSlider
          label={t('nav.promotions')}
          arrows={false}
          items={features}
          renderItem={(f) => (
            <Banner
              tone="dark"
              panel
              image={f.image}
              to={f.to}
              title={t(`${f.id}.title`)}
              text={t(`${f.id}.intro`)}
              cta={t(f.cta)}
            />
          )}
        />
        <PictureLink
          image={IMAGES.home.ambassador}
          alt="Babu88 official brand ambassador 2025/2026: Samira Khan Mahi"
          to="/promotions"
          className="overflow-hidden rounded-panel"
        />
        <MatchStrip />
        <PromoCards />
        <PhoneSection />
      </div>
    </div>
  );
}
