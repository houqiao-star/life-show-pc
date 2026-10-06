import React, { useRef, useEffect } from 'react';

type test = {
  htmlString: any;
};
const HtmlStringIframe: React.FC<test> = (props) => {
  const iframeRef: any = useRef(null);

  useEffect(() => {
    const iframeDocument =
      iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
    iframeDocument.open();

    iframeDocument.write(props.htmlString);
    iframeDocument.close();
  }, [props.htmlString]);

  return (
    <iframe
      ref={iframeRef}
      title="html-string-iframe"
      style={{ width: '100%', height: '400px', border: 'none' }}
    />
  );
};

export default HtmlStringIframe;
