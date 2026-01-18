declare module 'react-image-zoom' {
  interface ReactImageZoomProps {
    width: number;
    height: number;
    zoomWidth: number;
    img: string;
    zoomPosition: string;
  }

  const ReactImageZoom: React.FC<ReactImageZoomProps>;
  export default ReactImageZoom;
}