import { useParams, Navigate } from 'react-router-dom';
import { BackgroundRemover } from './BackgroundRemover';
import { CropResize } from './CropResize';
import { Compressor } from './Compressor';
import { Converter } from './Converter';
import { Upscaler } from './Upscaler';
import { BackgroundEditor } from './BackgroundEditor';
import { Watermark } from './Watermark';
import { BatchProcessing } from './BatchProcessing';
import { SocialMedia } from './SocialMedia';

const MAP: Record<string, () => JSX.Element> = {
  'background-remover': BackgroundRemover,
  'crop-resize': CropResize,
  compressor: Compressor,
  converter: Converter,
  upscaler: Upscaler,
  'background-editor': BackgroundEditor,
  watermark: Watermark,
  batch: BatchProcessing,
  social: SocialMedia,
};

export function ToolRouter() {
  const { slug } = useParams();
  const Component = slug ? MAP[slug] : undefined;
  if (!Component) return <Navigate to="/" replace />;
  return <Component />;
}
