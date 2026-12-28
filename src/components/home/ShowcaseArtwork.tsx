import { SCENES, type SceneId } from './showcaseArt';

/** Drawn stand-in for a missing photo pair. Its own chunk: normally never needed. */
export default function ShowcaseArtwork({ scene, layer }: { scene: SceneId; layer: 'bg' | 'subject' }) {
  return (
    <svg
      viewBox="0 0 320 240"
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      {SCENES[scene][layer]}
    </svg>
  );
}
