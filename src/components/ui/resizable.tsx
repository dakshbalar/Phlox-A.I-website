import React from "react";

const ResizablePanelGroup = ({ children, className, ...props }: any) => (
  <div className={className} {...props}>{children}</div>
);

const ResizablePanel = ({ children, ...props }: any) => (
  <div {...props}>{children}</div>
);

const ResizableHandle = ({ children, ...props }: any) => (
  <div {...props}>{children}</div>
);

export { ResizablePanelGroup, ResizablePanel, ResizableHandle };
