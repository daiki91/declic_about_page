import type { ReactNode } from 'react'
import { media } from '../lib/media'

type Props = { title: string; intro?: string; image?: string; children?: ReactNode }

export default function PageHero({ title, intro, image, children }: Props) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <div className="page-hero__text">
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          {children}
        </div>
        {image && (
          <div className="page-hero__img leaf leaf--tl">
            <img src={media(image, 1000)} alt="" />
          </div>
        )}
      </div>
      <span className="blob blob--green page-hero__blob" aria-hidden />
    </section>
  )
}
