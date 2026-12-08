import { createContext, useContext } from 'react';

/** Lets a landing page replace the embedded tool's H1/description with its own (one H1 per page). */
export const ToolHeadingContext = createContext<{ title: string; description: string } | null>(null);
export const useToolHeading = () => useContext(ToolHeadingContext);
