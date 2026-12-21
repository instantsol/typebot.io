import parserBabel from 'prettier/parser-babel'
import prettier from 'prettier/standalone'
import { scriptLoadErrorCode, typebotBundleUrl } from './shared'

type Props = {
  componentName: string
  initCode: string
  // Returned by the component
  jsx: string
  // Element that the init code adds to the page, to remove on unmount
  elementToRemove?: string
}

// Loads our own bundle: the @typebot.io/react package on npm is the upstream one.
// The comments prevent bundlers from trying to resolve the URL at build time.
export const parseReactComponentCode = ({
  componentName,
  initCode,
  jsx,
  elementToRemove,
}: Props) =>
  prettier.format(
    `import { useEffect } from "react";

const typebotUrl = "${typebotBundleUrl}";

export const ${componentName} = () => {
  useEffect(() => {
    let isUnmounted = false;

    import(/* webpackIgnore: true */ /* @vite-ignore */ typebotUrl).then(
      ({ default: Typebot }) => {
        if (isUnmounted) return;
        ${initCode}
      },
      () => ${scriptLoadErrorCode}
    );

    return () => {
      isUnmounted = true;
      ${
        elementToRemove
          ? `document.querySelector("${elementToRemove}")?.remove();`
          : ''
      }
    };
  }, []);

  return ${jsx};
};`,
    { parser: 'babel', plugins: [parserBabel] }
  )
