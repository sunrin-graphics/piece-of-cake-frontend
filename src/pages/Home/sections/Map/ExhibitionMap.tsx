import * as s from './map.css';
import { colorVars } from '@/styles/theme/colors.css';

import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { useEffect, useRef, useState } from 'react';
import { useMatch } from 'react-router';
import { Typography } from '@/components/ui/Typography';
import { EXHIBITION_VENUE } from '@/constants/exhibition';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const mapId = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;
const PAGE_TRANSITION_MS = 400;

type ExhibitionMapViewProps = {
  apiKey: string;
  mapId: string;
};

function MapMarker() {
  const map = useMap();

  if (map == null) return null;

  return (
    <AdvancedMarker position={EXHIBITION_VENUE.center}>
      <Pin />
    </AdvancedMarker>
  );
}

function ExhibitionMapView({ apiKey, mapId }: ExhibitionMapViewProps) {
  return (
    <APIProvider
      apiKey={apiKey}
      language='ko'
      libraries={['marker']}
      region='KR'
    >
      <Map
        disableDefaultUI
        className={s.map}
        mapId={mapId}
        defaultCenter={EXHIBITION_VENUE.center}
        defaultZoom={16}
        gestureHandling='greedy'
      >
        <MapMarker />
      </Map>
    </APIProvider>
  );
}

export function ExhibitionMap() {
  const isHome = useMatch({
    path: '/', end: true,
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const node = containerRef.current;

    if (node == null) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsVisible(entry?.isIntersecting ?? false);
    }, { rootMargin: '200px 0px' });

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHome == null || !isVisible) {
      return undefined;
    }

    const timer = window.setTimeout(() => setIsReady(true), PAGE_TRANSITION_MS);

    return () => {
      window.clearTimeout(timer);

      setIsReady(false);
    };
  }, [isHome, isVisible]);

  if (apiKey == null || apiKey === '') {
    return (
      <div className={s.mapFallback}>
        <Typography
          variant='body.default'
          color={colorVars.grayscale[65]}
          textAlign='center'
        >
          Google Maps API Key가 설정되지 않았습니다.
        </Typography>
      </div>
    );
  }

  if (mapId == null || mapId === '') {
    return (
      <div className={s.mapFallback}>
        <Typography
          variant='body.default'
          color={colorVars.grayscale[65]}
          textAlign='center'
        >
          Google Maps Map ID가 설정되지 않았습니다.
        </Typography>
      </div>
    );
  }

  /*
   * Route changes before exit animation ends — tear down Maps immediately
   * so marker cleanup does not run against a destroyed map instance.
   */
  if (isHome == null) {
    return (
      <div
        aria-hidden
        className={s.mapContainer}
      />
    );
  }

  return (
    <div
      ref={containerRef}
      data-map-root
      className={s.mapContainer}
    >
      {isReady && (
        <ExhibitionMapView
          apiKey={apiKey}
          mapId={mapId}
        />
      )}
    </div>
  );
}
