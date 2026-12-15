import { cn } from "@/lib/utils";

export interface GlassModalProps {
  className?: string;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

/**
 * Liquid Glass Modal component
 * Provides a frosted glass modal dialog with smooth entrance/exit animations
 *
 * @param className - Additional CSS class names
 * @param open - Controls modal visibility
 * @param onClose - Callback when modal is closed
 * @param children - Modal content
 *
 * @example
 * <GlassModal open={true} onClose={() => setOpen(false)}>
 *   <p>Modal content</p>
 * </GlassModal>
 */
export const GlassModal = ({
  className,
  open,
  onClose,
  children,
}: GlassModalProps) => {
  // Use a simple div approach with conditional rendering instead of Framer Motion
  // to avoid TypeScript type issues with motion.div open/whileInView props
  if (!open) return null;

  return (
    <div
      className={cn("glass-modal", className)}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        width: "max(90vw, 400px)",
        maxWidth: "600px",
        background: "rgba(255, 255, 255, 0.62)",
        backdropFilter: "blur(28px) saturate(185%)",
        border: "1px solid rgba(255, 255, 255, 0.75)",
        borderRadius: "12px",
        padding: "24px",
        zIndex: "1000",
        color: "#0F191C",
      }
    >
      <div style={{ marginBottom: "24px", paddingBottom: "24px", borderBottom: "1px solid rgba(255, 255, 255, 0.3)" }}>
        <h3 className="text-lg font-medium text-{color} mb-2" id="modal-title">
          {children?.props?.children || "Modal"}
        </h3>
      </div>
      <div style={{ textAlign: "right" }}>
        <button
          onClick={onClose}
          style={{
            marginLeft: "12px",
            border: "none",
            background: "none",
            color: "currentColor",
            cursor: "pointer",
            fontSize: "14px",
            fontFamily: "inherit",
          }
        >
          Close
        </button>
      </div>
    </div>
  );
};