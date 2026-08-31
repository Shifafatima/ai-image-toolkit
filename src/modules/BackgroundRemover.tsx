import { ToolShell } from '@/components/layout/ToolShell';
import { BackgroundRemoverWorkspace } from '@/components/bg/BackgroundRemoverWorkspace';
import { moduleBySlug } from '@/lib/modules';

const meta = moduleBySlug('background-remover')!;

export function BackgroundRemover() {
  return (
    <ToolShell {...meta}>
      <BackgroundRemoverWorkspace />
    </ToolShell>
  );
}
