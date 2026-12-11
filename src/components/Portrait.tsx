'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Repeat2 } from 'lucide-react';
import { name } from '../content/portfolio';

export default function Portrait() {
  const [showIllustration, setShowIllustration] = useState(false);

  return (
    <figure className="about-portrait">
      <Image
        src={showIllustration ? '/rajat-animated.png' : '/rajat-photo.jpg'}
        alt={showIllustration ? `Illustration of ${name}` : name}
        width={1408}
        height={1408}
        sizes="(min-width: 54rem) 19rem, (min-width: 25rem) 20rem, calc(100vw - 48px)"
      />
      <button type="button" className="portfolio-link" onClick={() => setShowIllustration(value => !value)}>
        <Repeat2 size={16} aria-hidden="true" />
        {showIllustration ? 'Switch to photo' : 'Switch to illustration'}
      </button>
    </figure>
  );
}
