// A large photograph of the front page. It is kept in two or three widths, and the browser takes the one that fits the screen.
import { srcOf } from '../../core/pictures.js';

export const files = (name, widths) => widths.map(w => `${srcOf(`/front/${name}-${w}.webp`)} ${w}w`).join(', ');
export default function Photo({ name, widths, ratio, sizes = '100vw', alt = '', ...more }) {
  const w = widths[widths.length - 1];
  return <img src={srcOf(`/front/${name}-${widths[0]}.webp`)} srcSet={files(name, widths)} sizes={sizes} width={w} height={Math.round(w / ratio)} alt={alt} loading="lazy" {...more} />;
}
