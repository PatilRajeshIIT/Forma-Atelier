import courtyard1600 from '../media/images/courtyard_residence_hero-1600.webp';
import courtyard800 from '../media/images/courtyard_residence_hero-800.webp';
import terra1200 from '../media/images/terra_house_villa-1200.webp';
import terra720 from '../media/images/terra_house_villa-720.webp';
import urban1200 from '../media/images/urban_loft_interior-1200.webp';
import urban720 from '../media/images/urban_loft_interior-720.webp';
import stillwater1200 from '../media/images/stillwater_retreat_pavilion-1200.webp';
import stillwater720 from '../media/images/stillwater_retreat_pavilion-720.webp';
import meridian1200 from '../media/images/meridian_workspace_atrium-1200.webp';
import meridian720 from '../media/images/meridian_workspace_atrium-720.webp';
import ivory1200 from '../media/images/ivory_residence_salon-1200.webp';
import ivory720 from '../media/images/ivory_residence_salon-720.webp';

export interface ResponsiveImageAsset {
  src: string;
  srcSet: string;
  width: number;
  height: number;
  sizes: string;
}

export const PROJECT_MEDIA = {
  courtyard: {
    src: courtyard1600,
    srcSet: `${courtyard800} 800w, ${courtyard1600} 1600w`,
    width: 1600,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 90vw',
  },
  terra: {
    src: terra1200,
    srcSet: `${terra720} 720w, ${terra1200} 1200w`,
    width: 1200,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
  urban: {
    src: urban1200,
    srcSet: `${urban720} 720w, ${urban1200} 1200w`,
    width: 1200,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
  stillwater: {
    src: stillwater1200,
    srcSet: `${stillwater720} 720w, ${stillwater1200} 1200w`,
    width: 1200,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 55vw',
  },
  meridian: {
    src: meridian1200,
    srcSet: `${meridian720} 720w, ${meridian1200} 1200w`,
    width: 1200,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
  ivory: {
    src: ivory1200,
    srcSet: `${ivory720} 720w, ${ivory1200} 1200w`,
    width: 1200,
    height: 900,
    sizes: '(max-width: 768px) 100vw, 50vw',
  },
} as const satisfies Record<string, ResponsiveImageAsset>;
