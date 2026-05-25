import * as s from './styles.css';

type SkeletonProps = {
  width?: number | string;
  height?: number | string;
  rounded?: number | string;
};

export function Skeleton({
  width = '100%',
  height = '100%',
  rounded,
}: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={s.skeleton}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        borderRadius: rounded != null
          ? typeof rounded === 'number' ? `${rounded}px` : rounded
          : undefined,
      }}
    />
  );
}
