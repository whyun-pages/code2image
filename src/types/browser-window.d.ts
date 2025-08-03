declare namespace JSX {
  interface IntrinsicElements {
    'browser-window': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      class?: string;
    };
  }
}