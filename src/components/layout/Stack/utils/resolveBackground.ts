import type { CSSProperties } from 'react';
import { colorVars } from '@/styles/theme/colors.css.ts';
import type { StackBackgroundLayer, StackBackgroundValue } from '../types';

function resolveLayer(layer: StackBackgroundLayer) {
  if (typeof layer === 'string') {
    return layer;
  }

  if ('grayscale' in layer) {
    return colorVars.grayscale[layer.grayscale];
  }

  return colorVars.brand[layer.brand];
}

function resolveLayeredBackground(layers: string[]): CSSProperties {
  const bottomLayer = layers[layers.length - 1];
  const topLayers = layers.slice(0, -1);

  if (topLayers.length === 0) {
    return { backgroundColor: bottomLayer };
  }

  return {
    backgroundColor: bottomLayer,
    backgroundImage: topLayers
      .map(layer => `linear-gradient(${layer}, ${layer})`)
      .join(', '),
    backgroundRepeat: topLayers.map(() => 'no-repeat').join(', '),
    backgroundSize: topLayers.map(() => '100% 100%').join(', '),
  };
}

export function resolveBackground(value: StackBackgroundValue | undefined): CSSProperties {
  if (value == null) {
    return {};
  }

  const layers = Array.isArray(value) ? value : [value];

  if (layers.length === 0) {
    return {};
  }

  return resolveLayeredBackground(layers.map(resolveLayer));
}
