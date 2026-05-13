import { SOCKET_KEY } from "../utils/socket-key";

export interface ElementUpdateData {
  // Metadata
  boardId: string;
  id: string;
  type: string; // e.g., 'path', 'rect', 'group'

  // Position & Transform
  left: number;
  top: number;
  width: number;
  height: number;
  scaleX: number;
  scaleY: number;
  angle: number;
  skewX: number;
  skewY: number;
  flipX: boolean;
  flipY: boolean;
  originX: string;
  originY: string;

  // Appearance
  fill: string;
  stroke: string;
  strokeWidth: number;
  strokeDashArray: number[] | null;
  strokeLineCap: string;
  strokeLineJoin: string;
  opacity: number;
  visible: boolean;
  backgroundColor: string;

  // Path/SVG Specific (For icons or free-drawing)
  path?: any[]; // Only if type is 'path'
  viewBoxWidth?: number;
  viewBoxHeight?: number;

  // Interaction State
  selectable: boolean;
  evented: boolean;
  locked?: boolean; // Maps to lockMovementX/Y etc.
}
