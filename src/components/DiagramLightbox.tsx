import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface LightboxImage {
  src: string;
  alt: string;
  caption: string;
}

interface DiagramLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export function DiagramLightbox({ image, onClose }: DiagramLightboxProps) {
  return (
    <Dialog open={Boolean(image)} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="lightbox-dialog-shell">
        {image && (
          <>
            <DialogHeader>
              <DialogTitle>Architecture Diagram</DialogTitle>
              <DialogDescription>{image.caption}</DialogDescription>
            </DialogHeader>
            <div className="lightbox-stage">
              <img src={image.src} alt={image.alt} />
            </div>
            <DialogFooter>
              <DialogClose variant="outline">Close</DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
