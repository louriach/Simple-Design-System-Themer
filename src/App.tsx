import React, { useState, useEffect } from 'react';
import { parseDesignTokens, generateUpdatedCSS, type ParsedTokens, type DesignToken } from './token-parser';
import { TokenControl } from './components/TokenControl';
import { ComponentPreview } from './components/ComponentPreview';
import QuickGenerateWizard from './components/QuickGenerateWizard';

// Import SDS components for collapsible sections
import { 
  Accordion, 
  AccordionItem, 
  Button,
  Text,
  TextSubheading,
  TextHeading 
} from '../figma-sds/src/ui/primitives';
import { Flex, Section } from '../figma-sds/src/ui/layout';

// Import SDS CSS
import '../figma-sds/src/ui/primitives/Accordion/accordion.css';
import '../figma-sds/src/ui/primitives/Button/button.css';
import '../figma-sds/src/ui/primitives/Text/text.css';
import '../figma-sds/src/ui/layout/Flex/flex.css';
import '../figma-sds/src/ui/layout/Section/section.css';
import '../figma-sds/src/icons.css';

import './App.css';

// Demo SDS theme CSS - Complete token set matching production SDS
const demoThemeCSS = `
:root {
  /* Color Primitives - Brand & Gray */
  --sds-color-brand-100: #f5f5f5;
  --sds-color-brand-200: #e6e6e6;
  --sds-color-brand-300: #d9d9d9;
  --sds-color-brand-400: #b3b3b3;
  --sds-color-brand-500: #757575;
  --sds-color-brand-600: #444444;
  --sds-color-brand-700: #383838;
  --sds-color-brand-800: #2c2c2c;
  --sds-color-brand-900: #1e1e1e;
  --sds-color-brand-1000: #111111;
  
  --sds-color-gray-100: #f5f5f5;
  --sds-color-gray-200: #e6e6e6;
  --sds-color-gray-300: #d9d9d9;
  --sds-color-gray-400: #b3b3b3;
  --sds-color-gray-500: #757575;
  --sds-color-gray-600: #444444;
  --sds-color-gray-700: #383838;
  --sds-color-gray-800: #2c2c2c;
  --sds-color-gray-900: #1e1e1e;
  --sds-color-gray-1000: #111111;
  
  /* Color Primitives - Slate (for neutral tokens) */
  --sds-color-slate-100: #f3f3f3;
  --sds-color-slate-200: #e3e3e3;
  --sds-color-slate-300: #cdcdcd;
  --sds-color-slate-400: #b2b2b2;
  --sds-color-slate-500: #949494;
  --sds-color-slate-600: #767676;
  --sds-color-slate-700: #5a5a5a;
  --sds-color-slate-800: #434343;
  --sds-color-slate-900: #303030;
  --sds-color-slate-1000: #242424;
  
  /* Color Primitives - Functional Colors */
  --sds-color-red-100: #fee9e7;
  --sds-color-red-200: #fdd3d0;
  --sds-color-red-300: #fcb3ad;
  --sds-color-red-400: #f4776a;
  --sds-color-red-500: #ec221f;
  --sds-color-red-600: #900b09;
  --sds-color-red-700: #900b09;
  --sds-color-red-800: #6c0704;
  --sds-color-red-900: #500503;
  --sds-color-red-1000: #300603;
  
  --sds-color-green-100: #ebffee;
  --sds-color-green-200: #cff7d3;
  --sds-color-green-300: #aff4c6;
  --sds-color-green-400: #85e0a3;
  --sds-color-green-500: #14ae5c;
  --sds-color-green-600: #009951;
  --sds-color-green-700: #008043;
  --sds-color-green-800: #02542d;
  --sds-color-green-900: #024023;
  --sds-color-green-1000: #062d1b;
  
  --sds-color-white-100: #ffffff0d;
  --sds-color-white-200: #ffffff1a;
  --sds-color-white-300: #ffffff33;
  --sds-color-white-400: #ffffff66;
  --sds-color-white-500: #ffffffb2;
  --sds-color-white-600: #ffffffcc;
  --sds-color-white-700: #ffffffd9;
  --sds-color-white-800: #ffffffe5;
  --sds-color-white-900: #fffffff2;
  --sds-color-white-1000: #ffffff;
  
  /* Color Primitives - Black */
  --sds-color-black-100: #0c0c0d0d;
  --sds-color-black-200: #0c0c0d1a;
  --sds-color-black-300: #0c0c0d33;
  --sds-color-black-400: #0c0c0d66;
  --sds-color-black-500: #0c0c0db2;
  --sds-color-black-600: #0c0c0dcc;
  --sds-color-black-700: #0c0c0dd9;
  --sds-color-black-800: #0c0c0de5;
  --sds-color-black-900: #0c0c0df2;
  --sds-color-black-1000: #0c0c0d;
  
  /* Color Primitives - Pink */
  --sds-color-pink-100: #fcf1fd;
  --sds-color-pink-200: #fae1fa;
  --sds-color-pink-300: #f5c0ef;
  --sds-color-pink-400: #f19edc;
  --sds-color-pink-500: #ea3fb8;
  --sds-color-pink-600: #d732a8;
  --sds-color-pink-700: #ba2a92;
  --sds-color-pink-800: #8a226f;
  --sds-color-pink-900: #57184a;
  --sds-color-pink-1000: #3f1536;
  
  /* Color Primitives - Yellow */
  --sds-color-yellow-100: #fffbeb;
  --sds-color-yellow-200: #fff1c2;
  --sds-color-yellow-300: #ffe8a3;
  --sds-color-yellow-400: #e8b931;
  --sds-color-yellow-500: #e5a000;
  --sds-color-yellow-600: #bf6a02;
  --sds-color-yellow-700: #975102;
  --sds-color-yellow-800: #682d03;
  --sds-color-yellow-900: #522504;
  --sds-color-yellow-1000: #401b01;
  
  /* Semantic Background Colors */
  --sds-color-background-brand-default: var(--sds-color-brand-800);
  --sds-color-background-brand-hover: var(--sds-color-brand-900);
  --sds-color-background-brand-secondary: var(--sds-color-brand-200);
  --sds-color-background-brand-secondary-hover: var(--sds-color-brand-300);
  --sds-color-background-brand-tertiary: var(--sds-color-brand-100);
  --sds-color-background-brand-tertiary-hover: var(--sds-color-brand-200);
  
  --sds-color-background-default-default: var(--sds-color-white-1000);
  --sds-color-background-default-default-hover: var(--sds-color-gray-100);
  --sds-color-background-default-secondary: var(--sds-color-gray-100);
  --sds-color-background-default-secondary-hover: var(--sds-color-gray-200);
  --sds-color-background-default-tertiary: var(--sds-color-gray-300);
  --sds-color-background-default-tertiary-hover: var(--sds-color-gray-400);
  
  --sds-color-background-neutral-default: var(--sds-color-slate-700);
  --sds-color-background-neutral-hover: var(--sds-color-slate-800);
  --sds-color-background-neutral-secondary: var(--sds-color-slate-300);
  --sds-color-background-neutral-secondary-hover: var(--sds-color-slate-400);
  --sds-color-background-neutral-tertiary: var(--sds-color-slate-200);
  --sds-color-background-neutral-tertiary-hover: var(--sds-color-slate-300);
  
  --sds-color-background-danger-default: var(--sds-color-red-500);
  --sds-color-background-danger-hover: var(--sds-color-red-600);
  --sds-color-background-danger-secondary: var(--sds-color-red-200);
  --sds-color-background-danger-secondary-hover: var(--sds-color-red-300);
  --sds-color-background-danger-tertiary: var(--sds-color-red-100);
  --sds-color-background-danger-tertiary-hover: var(--sds-color-red-200);
  
  --sds-color-background-positive-default: var(--sds-color-green-500);
  --sds-color-background-positive-hover: var(--sds-color-green-600);
  --sds-color-background-positive-secondary: var(--sds-color-green-200);
  --sds-color-background-positive-secondary-hover: var(--sds-color-green-300);
  --sds-color-background-positive-tertiary: var(--sds-color-green-100);
  --sds-color-background-positive-tertiary-hover: var(--sds-color-green-200);
  
  --sds-color-background-disabled-default: var(--sds-color-brand-300);
  
  --sds-color-background-warning-default: var(--sds-color-yellow-400);
  --sds-color-background-warning-hover: var(--sds-color-yellow-500);
  --sds-color-background-warning-secondary: var(--sds-color-yellow-200);
  --sds-color-background-warning-secondary-hover: var(--sds-color-yellow-300);
  --sds-color-background-warning-tertiary: var(--sds-color-yellow-100);
  --sds-color-background-warning-tertiary-hover: var(--sds-color-yellow-200);
  
  --sds-color-background-utilities-blanket: #000000b2;
  --sds-color-background-utilities-measurement: var(--sds-color-pink-200);
  --sds-color-background-utilities-overlay: #00000080;
  --sds-color-background-utilities-scrim: #ffffffcc;
  
  /* Semantic Border Colors */
  --sds-color-border-brand-default: var(--sds-color-brand-800);
  --sds-color-border-brand-secondary: var(--sds-color-brand-600);
  --sds-color-border-brand-tertiary: var(--sds-color-brand-500);
  
  --sds-color-border-default-default: var(--sds-color-gray-300);
  --sds-color-border-default-secondary: var(--sds-color-gray-500);
  --sds-color-border-default-tertiary: var(--sds-color-gray-700);
  
  --sds-color-border-neutral-default: var(--sds-color-slate-900);
  --sds-color-border-neutral-secondary: var(--sds-color-slate-600);
  --sds-color-border-neutral-tertiary: var(--sds-color-slate-400);
  
  --sds-color-border-danger-default: var(--sds-color-red-700);
  --sds-color-border-danger-secondary: var(--sds-color-red-600);
  --sds-color-border-danger-tertiary: var(--sds-color-red-500);
  
  --sds-color-border-positive-default: var(--sds-color-green-800);
  --sds-color-border-positive-secondary: var(--sds-color-green-600);
  --sds-color-border-positive-tertiary: var(--sds-color-green-500);
  
  --sds-color-border-disabled-default: var(--sds-color-brand-400);
  
  --sds-color-border-warning-default: var(--sds-color-yellow-900);
  --sds-color-border-warning-secondary: var(--sds-color-yellow-700);
  --sds-color-border-warning-tertiary: var(--sds-color-yellow-600);
  
  --sds-color-border-utilities-measurement: var(--sds-color-pink-400);
  --sds-color-border-utilities-swatch: #0000003d;
  
  /* Semantic Text Colors */
  --sds-color-text-brand-default: var(--sds-color-brand-800);
  --sds-color-text-brand-on-brand: var(--sds-color-brand-100);
  --sds-color-text-brand-secondary: var(--sds-color-brand-600);
  --sds-color-text-brand-tertiary: var(--sds-color-brand-500);
  
  --sds-color-text-default-default: var(--sds-color-gray-900);
  --sds-color-text-default-secondary: var(--sds-color-gray-500);
  --sds-color-text-default-tertiary: var(--sds-color-gray-700);
  
  --sds-color-text-neutral-default: var(--sds-color-slate-900);
  --sds-color-text-neutral-on-neutral: var(--sds-color-slate-100);
  --sds-color-text-neutral-secondary: var(--sds-color-slate-700);
  --sds-color-text-neutral-tertiary: var(--sds-color-slate-600);
  
  --sds-color-text-danger-default: var(--sds-color-red-700);
  --sds-color-text-danger-on-danger: var(--sds-color-red-100);
  --sds-color-text-danger-secondary: var(--sds-color-red-600);
  --sds-color-text-danger-tertiary: var(--sds-color-red-500);
  
  --sds-color-text-positive-default: var(--sds-color-green-800);
  --sds-color-text-positive-on-positive: var(--sds-color-green-100);
  --sds-color-text-positive-secondary: var(--sds-color-green-600);
  --sds-color-text-positive-tertiary: var(--sds-color-green-500);
  
  --sds-color-text-disabled-default: var(--sds-color-brand-500);
  
  --sds-color-text-warning-default: var(--sds-color-yellow-900);
  --sds-color-text-warning-on-warning: var(--sds-color-yellow-900);
  --sds-color-text-warning-secondary: var(--sds-color-yellow-700);
  --sds-color-text-warning-tertiary: var(--sds-color-yellow-600);
  
  /* Icon Colors */
  --sds-color-icon-brand-default: var(--sds-color-brand-800);
  --sds-color-icon-brand-on-brand: var(--sds-color-brand-100);
  --sds-color-icon-brand-on-brand-secondary: var(--sds-color-brand-900);
  --sds-color-icon-brand-on-brand-tertiary: var(--sds-color-brand-800);
  --sds-color-icon-brand-secondary: var(--sds-color-brand-600);
  --sds-color-icon-brand-tertiary: var(--sds-color-brand-500);
  
  --sds-color-icon-default-default: var(--sds-color-gray-900);
  --sds-color-icon-default-secondary: var(--sds-color-gray-700);
  --sds-color-icon-default-tertiary: var(--sds-color-gray-400);
  
  --sds-color-icon-neutral-default: var(--sds-color-slate-900);
  --sds-color-icon-neutral-on-neutral: var(--sds-color-slate-100);
  --sds-color-icon-neutral-on-neutral-secondary: var(--sds-color-slate-900);
  --sds-color-icon-neutral-on-neutral-tertiary: var(--sds-color-slate-800);
  --sds-color-icon-neutral-secondary: var(--sds-color-slate-700);
  --sds-color-icon-neutral-tertiary: var(--sds-color-slate-600);
  
  --sds-color-icon-danger-default: var(--sds-color-red-700);
  --sds-color-icon-danger-on-danger: var(--sds-color-red-100);
  --sds-color-icon-danger-on-danger-secondary: var(--sds-color-red-700);
  --sds-color-icon-danger-on-danger-tertiary: var(--sds-color-red-700);
  --sds-color-icon-danger-secondary: var(--sds-color-red-600);
  --sds-color-icon-danger-tertiary: var(--sds-color-red-500);
  
  --sds-color-icon-positive-default: var(--sds-color-green-800);
  --sds-color-icon-positive-on-positive: var(--sds-color-green-100);
  --sds-color-icon-positive-on-positive-secondary: var(--sds-color-green-700);
  --sds-color-icon-positive-on-positive-tertiary: var(--sds-color-green-700);
  --sds-color-icon-positive-secondary: var(--sds-color-green-600);
  --sds-color-icon-positive-tertiary: var(--sds-color-green-500);
  
  --sds-color-icon-warning-default: var(--sds-color-yellow-900);
  --sds-color-icon-warning-on-warning: var(--sds-color-yellow-900);
  --sds-color-icon-warning-on-warning-secondary: var(--sds-color-yellow-900);
  --sds-color-icon-warning-on-warning-tertiary: var(--sds-color-yellow-700);
  --sds-color-icon-warning-secondary: var(--sds-color-yellow-700);
  --sds-color-icon-warning-tertiary: var(--sds-color-yellow-600);
  
  --sds-color-icon-disabled-default: var(--sds-color-brand-500);
  --sds-color-icon-utilities-measurement: var(--sds-color-pink-600);
  
  /* Typography Primitives */
  --sds-typography-family-mono: "roboto mono", monospace;
  --sds-typography-family-sans: "inter", sans-serif;
  --sds-typography-family-serif: "noto serif", serif;
  
  --sds-typography-scale-01: 0.75rem;
  --sds-typography-scale-02: 0.875rem;
  --sds-typography-scale-03: 1rem;
  --sds-typography-scale-04: 1.25rem;
  --sds-typography-scale-05: 1.5rem;
  --sds-typography-scale-06: 2rem;
  --sds-typography-scale-07: 2.5rem;
  --sds-typography-scale-08: 3rem;
  --sds-typography-scale-09: 4rem;
  --sds-typography-scale-10: 4.5rem;
  
  --sds-typography-weight-thin: 100;
  --sds-typography-weight-thin-italic: 100 italic;
  --sds-typography-weight-extra-light: 200;
  --sds-typography-weight-extralight-italic: 200 italic;
  --sds-typography-weight-light: 300;
  --sds-typography-weight-light-italic: 300 italic;
  --sds-typography-weight-regular: 400;
  --sds-typography-weight-regular-italic: italic;
  --sds-typography-weight-medium: 500;
  --sds-typography-weight-medium-italic: 500 italic;
  --sds-typography-weight-semibold: 600;
  --sds-typography-weight-semibold-italic: 600 italic;
  --sds-typography-weight-bold: 700;
  --sds-typography-weight-bold-italic: 700 italic;
  --sds-typography-weight-extra-bold: 800;
  --sds-typography-weight-extra-bold-italic: 800 italic;
  --sds-typography-weight-black: 900;
  --sds-typography-weight-black-italic: 900 italic;
  
  /* Typography Semantic Tokens */
  --sds-typography-body-font-family: var(--sds-typography-family-sans);
  --sds-typography-body-font-style-italic: var(--sds-typography-weight-regular-italic);
  --sds-typography-body-font-weight-regular: var(--sds-typography-weight-regular);
  --sds-typography-body-font-weight-strong: var(--sds-typography-weight-semibold);
  --sds-typography-body-size-large: var(--sds-typography-scale-04);
  --sds-typography-body-size-medium: var(--sds-typography-scale-03);
  --sds-typography-body-size-small: var(--sds-typography-scale-02);
  
  --sds-typography-code-font-family: var(--sds-typography-family-mono);
  --sds-typography-code-font-weight: var(--sds-typography-body-font-weight-regular);
  --sds-typography-code-size-base: var(--sds-typography-body-size-medium);
  --sds-typography-code-size-large: var(--sds-typography-body-size-large);
  --sds-typography-code-size-small: var(--sds-typography-body-size-small);
  
  --sds-typography-heading-font-family: var(--sds-typography-family-sans);
  --sds-typography-heading-font-weight: var(--sds-typography-weight-semibold);
  --sds-typography-heading-size-base: var(--sds-typography-scale-05);
  --sds-typography-heading-size-large: var(--sds-typography-scale-06);
  --sds-typography-heading-size-small: var(--sds-typography-scale-04);
  
  --sds-typography-subheading-font-family: var(--sds-typography-family-sans);
  --sds-typography-subheading-font-weight: var(--sds-typography-weight-regular);
  --sds-typography-subheading-size-large: var(--sds-typography-scale-05);
  --sds-typography-subheading-size-medium: var(--sds-typography-scale-04);
  --sds-typography-subheading-size-small: var(--sds-typography-scale-03);
  
  --sds-typography-subtitle-font-family: var(--sds-typography-family-sans);
  --sds-typography-subtitle-font-weight: var(--sds-typography-weight-regular);
  --sds-typography-subtitle-size-base: var(--sds-typography-scale-06);
  --sds-typography-subtitle-size-large: var(--sds-typography-scale-07);
  --sds-typography-subtitle-size-small: var(--sds-typography-scale-05);
  
  --sds-typography-title-hero-font-family: var(--sds-typography-family-sans);
  --sds-typography-title-hero-font-weight: var(--sds-typography-weight-bold);
  --sds-typography-title-hero-size: var(--sds-typography-scale-10);
  
  --sds-typography-title-page-font-family: var(--sds-typography-family-sans);
  --sds-typography-title-page-font-weight: var(--sds-typography-weight-bold);
  --sds-typography-title-page-size-base: var(--sds-typography-scale-08);
  --sds-typography-title-page-size-large: var(--sds-typography-scale-09);
  --sds-typography-title-page-size-small: var(--sds-typography-scale-07);
  
  /* Font Tokens */
  --sds-font-title-hero: normal var(--sds-typography-title-hero-font-weight) var(--sds-typography-title-hero-size) var(--sds-typography-title-hero-font-family);
  --sds-font-title-page: normal var(--sds-typography-title-page-font-weight) var(--sds-typography-title-page-size-base) var(--sds-typography-title-page-font-family);
  --sds-font-subtitle: normal var(--sds-typography-subtitle-font-weight) var(--sds-typography-subtitle-size-base) var(--sds-typography-subtitle-font-family);
  --sds-font-heading: normal var(--sds-typography-heading-font-weight) var(--sds-typography-heading-size-base) var(--sds-typography-heading-font-family);
  --sds-font-subheading: normal var(--sds-typography-subheading-font-weight) var(--sds-typography-subheading-size-medium) var(--sds-typography-subheading-font-family);
  --sds-font-body-base: normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);
  --sds-font-body-strong: normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);
  --sds-font-body-emphasis: var(--sds-typography-body-font-style-italic) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);
  --sds-font-body-link: normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);
  --sds-font-body-small: normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-small) var(--sds-typography-body-font-family);
  --sds-font-body-small-strong: normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-small) var(--sds-typography-body-font-family);
  --sds-font-single-line-body-base: normal var(--sds-typography-body-font-weight-regular) var(--sds-typography-body-size-medium) var(--sds-typography-body-font-family);
  --sds-font-body-code: normal var(--sds-typography-code-font-weight) var(--sds-typography-code-size-base) var(--sds-typography-code-font-family);
  --sds-font-single-line-body-small-strong: normal var(--sds-typography-body-font-weight-strong) var(--sds-typography-body-size-small) var(--sds-typography-body-font-family);
  --sds-font-utilities-component-notes-regular: normal var(--sds-typography-weight-regular) var(--sds-typography-scale-03) var(--sds-typography-family-mono);
  --sds-font-utilities-component-notes-bold: normal var(--sds-typography-weight-bold) var(--sds-typography-scale-03) var(--sds-typography-family-mono);
  
  /* Size Tokens */
  --sds-size-radius-100: 0.25rem;
  --sds-size-radius-200: 0.5rem;
  --sds-size-radius-300: 0.75rem;
  --sds-size-radius-400: 1rem;
  --sds-size-radius-500: 1.25rem;
  --sds-size-radius-600: 1.5rem;
  --sds-size-radius-700: 1.75rem;
  --sds-size-radius-800: 2rem;
  --sds-size-radius-900: 2.25rem;
  --sds-size-radius-1000: 2.5rem;
  
  --sds-size-space-0: 0rem;
  --sds-size-space-050: 0.125rem;
  --sds-size-space-100: 0.25rem;
  --sds-size-space-150: 0.375rem;
  --sds-size-space-200: 0.5rem;
  --sds-size-space-300: 0.75rem;
  --sds-size-space-400: 1rem;
  --sds-size-space-600: 1.5rem;
  --sds-size-space-800: 2rem;
  --sds-size-space-1200: 3rem;
  --sds-size-space-1600: 4rem;
  --sds-size-space-2400: 6rem;
  --sds-size-space-4000: 10rem;
  --sds-size-space-negative-100: -0.25rem;
  --sds-size-space-negative-200: -0.5rem;
  --sds-size-space-negative-300: -0.75rem;
  --sds-size-space-negative-400: -1rem;
  --sds-size-space-negative-600: -1.5rem;
  
  --sds-size-stroke-border: 0.0625rem;
  --sds-size-stroke-focus-ring: 0.125rem;
  
  /* Depth/Blur Tokens */
  --sds-size-depth-0: 0rem;
  --sds-size-depth-025: 0.125rem;
  --sds-size-depth-100: 0.25rem;
  --sds-size-depth-400: 1rem;
  --sds-size-depth-800: 2rem;
  --sds-size-depth-negative-025: -0.125rem;
  --sds-size-depth-negative-100: -0.25rem;
  --sds-size-depth-negative-200: -0.5rem;
  --sds-size-blur-100: 0.25rem;
  
  /* Effects Tokens */
  --sds-effects-shadows-drop-shadow-100: var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) var(--sds-size-depth-0) var(--sds-color-black-100);
  --sds-effects-shadows-drop-shadow-200: var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) var(--sds-size-depth-0) var(--sds-color-black-100), var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) var(--sds-size-depth-0) var(--sds-color-black-200);
  --sds-effects-shadows-drop-shadow-300: var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-025) var(--sds-color-black-100), var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-025) var(--sds-color-black-200);
  --sds-effects-shadows-drop-shadow-400: var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-100) var(--sds-color-black-100), var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-800) var(--sds-size-depth-negative-100) var(--sds-color-black-200);
  --sds-effects-shadows-drop-shadow-500: var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-100) var(--sds-color-black-100), var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-400) var(--sds-size-depth-negative-200) var(--sds-color-black-200);
  --sds-effects-shadows-drop-shadow-600: var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-800) var(--sds-size-depth-negative-200) var(--sds-color-black-400);
  
  --sds-effects-shadows-inner-shadow-100: inset var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-blur-100) var(--sds-size-depth-0) var(--sds-color-black-100);
  --sds-effects-shadows-inner-shadow-200: inset var(--sds-size-depth-0) var(--sds-size-depth-025) var(--sds-size-depth-100) var(--sds-size-depth-0) var(--sds-color-black-100);
  --sds-effects-shadows-inner-shadow-300: inset var(--sds-size-depth-0) var(--sds-size-depth-100) var(--sds-size-depth-100) var(--sds-size-depth-negative-025) var(--sds-color-black-100);
  --sds-effects-shadows-inner-shadow-400: inset var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-800) var(--sds-size-depth-negative-100) var(--sds-color-black-200);
  --sds-effects-shadows-inner-shadow-500: inset var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-400) var(--sds-size-depth-negative-200) var(--sds-color-black-200);
  --sds-effects-shadows-inner-shadow-600: inset var(--sds-size-depth-0) var(--sds-size-depth-400) var(--sds-size-depth-800) var(--sds-size-depth-negative-200) var(--sds-color-black-400);
  
  --sds-effects-backdrop-filter-blur-overlay: blur(var(--sds-size-blur-100));
  --sds-effects-filter-blur-layer: blur(var(--sds-size-blur-100));
  --sds-effects-backdrop-filter-blur-glass: blur(var(--sds-size-blur-100));
}

.button {
  align-items: center;
  border-radius: var(--sds-size-radius-200);
  background: var(--button-background-color);
  color: var(--button-color);
  cursor: pointer;
  display: inline-flex;
  font: var(--button-font);
  gap: var(--sds-size-space-200);
  justify-content: center;
  line-height: 1;
  padding: var(--button-padding-y) var(--button-padding-x);
  border: var(--sds-size-stroke-border) solid var(--button-border-color);
}

.button-size-small {
  --button-font: var(--sds-font-body-small);
  --button-padding-x: var(--sds-size-space-200);
  --button-padding-y: var(--sds-size-space-200);
}

.button-size-medium {
  --button-font: var(--sds-font-body-base);
  --button-padding-x: var(--sds-size-space-300);
  --button-padding-y: var(--sds-size-space-300);
}

.button-variant-primary {
  --button-background-color: var(--sds-color-background-brand-default);
  --button-border-color: var(--sds-color-border-brand-default);
  --button-color: var(--sds-color-text-brand-on-brand);
}

.button-variant-neutral {
  --button-background-color: var(--sds-color-background-neutral-tertiary);
  --button-border-color: var(--sds-color-border-neutral-tertiary);
  --button-color: var(--sds-color-text-neutral-default);
}

.button-variant-neutral-alt {
  --button-background-color: var(--sds-color-background-default-secondary);
  --button-border-color: var(--sds-color-border-default-default);
  --button-color: var(--sds-color-text-default-default);
}

.button-variant-subtle {
  --button-background-color: transparent;
  --button-border-color: transparent;
  --button-color: var(--sds-color-text-brand-default);
}

.button-variant-danger-primary {
  --button-background-color: var(--sds-color-background-danger-default);
  --button-border-color: var(--sds-color-border-danger-secondary);
  --button-color: var(--sds-color-text-danger-on-danger);
}

.button-variant-danger-subtle {
  --button-background-color: transparent;
  --button-border-color: transparent;
  --button-color: var(--sds-color-text-danger-default);
}

/* Button States */
.button-variant-primary:hover {
  --button-background-color: var(--sds-color-background-brand-hover);
  --button-border-color: var(--sds-color-border-brand-default);
}

.button-variant-neutral:hover {
  --button-background-color: var(--sds-color-background-neutral-tertiary-hover);
}

.button-variant-neutral-alt:hover {
  --button-background-color: var(--sds-color-background-default-secondary-hover);
}

.button-variant-subtle:hover {
  --button-background-color: var(--sds-color-background-default-default-hover);
}

.button-variant-danger-primary:hover {
  --button-background-color: var(--sds-color-background-danger-hover);
  --button-border-color: var(--sds-color-border-danger-default);
}

.button-variant-danger-subtle:hover {
  --button-background-color: var(--sds-color-background-danger-tertiary-hover);
}

.button:disabled, .button[data-disabled] {
  cursor: default;
  pointer-events: none;
  --button-background-color: var(--sds-color-background-disabled-default);
  --button-border-color: var(--sds-color-border-disabled-default);
  --button-color: var(--sds-color-text-disabled-default);
}

.button:focus-visible, .button[data-focus-visible] {
  outline: none;
  position: relative;
}

.button:focus-visible::before, .button[data-focus-visible]::before {
  content: "";
  position: absolute;
  inset: -3px;
  border-radius: calc(var(--sds-size-radius-200) + 3px);
  box-shadow: 0 0 0 var(--sds-size-stroke-focus-ring) var(--sds-color-border-brand-default);
}
`;

// Helper function to sort tokens within collections
function sortTokensInCollection(tokens: DesignToken[]): DesignToken[] {
  return tokens.sort((a, b) => {
    // For primitive colors, sort by numeric suffix
    if (a.collection === 'Primitives' && b.collection === 'Primitives') {
      const aNum = parseInt(a.name.split('-').pop() || '0');
      const bNum = parseInt(b.name.split('-').pop() || '0');
      if (aNum !== bNum) return aNum - bNum;
    }
    
    // Default alphabetical sort
    return a.name.localeCompare(b.name);
  });
}

type AppMode = 'selection' | 'quick-generate' | 'full-customizer';

function App() {
  const [appMode, setAppMode] = useState<AppMode>('selection');
  const [parsedTokens, setParsedTokens] = useState<ParsedTokens | null>(null);
  const [tokenUpdates, setTokenUpdates] = useState<Record<string, string>>({});
  // Removed activeCategory state - using accordion sections instead
  const [customCSS, setCustomCSS] = useState<string>(demoThemeCSS);
  const [showPreview, setShowPreview] = useState<boolean>(true);

  // Parse tokens on mount
  useEffect(() => {
    const tokens = parseDesignTokens(demoThemeCSS);
    setParsedTokens(tokens);
  }, []);

  // Update CSS when token values change
  useEffect(() => {
    if (Object.keys(tokenUpdates).length > 0) {
      const updatedCSS = generateUpdatedCSS(demoThemeCSS, tokenUpdates);
      setCustomCSS(updatedCSS);
    }
  }, [tokenUpdates]);

  const handleTokenChange = (tokenName: string, newValue: string) => {
    setTokenUpdates(prev => ({
      ...prev,
      [tokenName]: newValue
    }));
  };

  const resetTokens = () => {
    setTokenUpdates({});
    setCustomCSS(demoThemeCSS);
  };

  const exportCSS = () => {
    const updatedCSS = generateUpdatedCSS(demoThemeCSS, tokenUpdates);
    const blob = new Blob([updatedCSS], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom-sds-theme.css';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    const tokenData = {
      metadata: {
        name: 'Custom SDS Theme',
        description: 'Customized theme for Simple Design System',
        createdAt: new Date().toISOString(),
      },
      tokens: tokenUpdates
    };
    
    const blob = new Blob([JSON.stringify(tokenData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom-sds-tokens.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportForFigma = () => {
    if (!parsedTokens) return;

    // Check if there are any modifications to export
    if (Object.keys(tokenUpdates).length === 0) {
      alert('No token changes to export. Please modify some tokens first.');
      return;
    }

    // Create export for Figma plugin with only modified tokens
    const figmaExport = {
      metadata: {
        exportType: 'figma-plugin',
        version: '1.0',
        source: 'Simple Design System Themer',
        exportedAt: new Date().toISOString(),
        totalTokens: Object.values(parsedTokens).reduce((sum, category) => sum + category.tokens.length, 0),
        modifiedTokens: Object.keys(tokenUpdates).length,
        exportedTokens: Object.keys(tokenUpdates).length // Only modified tokens are exported
      },
      tokens: {} as Record<string, {
        originalValue: string;
        currentValue: string;
        isModified: boolean;
        type: string;
        collection: string;
        isPrimitive: boolean;
      }>
    };

    // Process only modified tokens
    Object.values(parsedTokens).forEach(category => {
      category.tokens.forEach((token: DesignToken) => {
        // Only include tokens that have been modified
        if (token.name in tokenUpdates) {
          const currentValue = tokenUpdates[token.name];
          
          figmaExport.tokens[token.name] = {
            originalValue: token.value,
            currentValue: currentValue,
            isModified: true, // All exported tokens are modified
            type: token.type,
            collection: token.collection || 'other',
            isPrimitive: token.isPrimitive
          };
        }
      });
    });

    console.log('Exporting', Object.keys(figmaExport.tokens).length, 'modified tokens:', Object.keys(figmaExport.tokens));

    const blob = new Blob([JSON.stringify(figmaExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sds-tokens-for-figma.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  // Show mode selection screen
  if (appMode === 'selection') {
    return (
      <div className="app-mode-selection">
        <div className="mode-selection-content">
          <header className="mode-selection-header">
            <h1>Simple Design System Themer</h1>
            <p>Choose how you'd like to customize your design system</p>
          </header>
          
          <div className="mode-options">
            <div className="mode-option" onClick={() => setAppMode('quick-generate')}>
              <div className="mode-icon">⚡</div>
              <h2>Quick Generate</h2>
              <p>Create a complete design system from just your brand colors and font. Perfect for getting started quickly.</p>
              <ul>
                <li>Pick 4 brand colors</li>
                <li>Choose your font</li>
                <li>Set base font size</li>
                <li>Generate 100+ tokens automatically</li>
              </ul>
              <Button>Start Quick Generate</Button>
            </div>
            
            <div className="mode-option" onClick={() => setAppMode('full-customizer')}>
              <div className="mode-icon">🎛️</div>
              <h2>Full Customizer</h2>
              <p>Fine-tune every aspect of your design system with complete control over all tokens.</p>
              <ul>
                <li>Edit 200+ individual tokens</li>
                <li>Advanced color management</li>
                <li>Typography fine-tuning</li>
                <li>Export to Figma plugin</li>
              </ul>
              <Button variant="subtle">Open Full Customizer</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!parsedTokens) {
    return (
      <div className="app-loading">
        <h1>Simple Design System Themer</h1>
        <p>Loading design tokens...</p>
      </div>
    );
  }

  // Show Quick Generate wizard
  if (appMode === 'quick-generate') {
    return <QuickGenerateWizard onBack={() => setAppMode('selection')} />;
  }

  const categories = Object.keys(parsedTokens) as Array<keyof ParsedTokens>;

  return (
    <div className="app">
      <Section padding="600">
        <Flex direction="column" gap="600" style={{ maxWidth: '1400px', margin: '0 auto' } as React.CSSProperties}>
          {/* Header */}
          <Flex alignSecondary="center" alignPrimary="space-between">
            <Flex alignSecondary="center" gap="400">
              <Button variant="subtle" onClick={() => setAppMode('selection')}>← Back to Mode Selection</Button>
              <Flex direction="column" gap="100">
                <TextHeading>Full Customizer</TextHeading>
                <Text>Fine-tune every aspect of your design system with complete token control</Text>
              </Flex>
            </Flex>
            
            <Flex gap="300" alignSecondary="center">
              <Button 
                variant="subtle" 
                onClick={() => setShowPreview(!showPreview)}
              >
                {showPreview ? 'Hide' : 'Show'} Preview
              </Button>
              <Button variant="subtle" onClick={resetTokens}>
                Reset All
              </Button>
              <Button variant="subtle" onClick={exportCSS}>
                Export CSS
              </Button>
              <Button variant="subtle" onClick={exportJSON}>
                Export JSON
              </Button>
              <Button 
                onClick={exportForFigma} 
                disabled={Object.keys(tokenUpdates).length === 0}
                title={Object.keys(tokenUpdates).length === 0 ? 'No tokens modified yet' : `Export ${Object.keys(tokenUpdates).length} modified tokens to Figma`}
              >
                Export for Figma ({Object.keys(tokenUpdates).length})
              </Button>
            </Flex>
          </Flex>

          {/* Stats and Info */}
          <Flex 
            alignSecondary="center" 
            alignPrimary="space-between"
            style={{
              background: 'var(--sds-color-background-default-secondary)',
              padding: 'var(--sds-size-space-400)',
              borderRadius: 'var(--sds-size-radius-200)',
              border: '1px solid var(--sds-color-border-default-default)'
            } as React.CSSProperties}
          >
            <Flex alignSecondary="center" gap="600">
              <Flex direction="column" gap="100">
                <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                  Total Tokens
                </TextSubheading>
                <Text style={{ fontWeight: 'var(--sds-typography-weight-semibold)' } as React.CSSProperties}>
                  {Object.values(parsedTokens).reduce((sum, category) => sum + category.tokens.length, 0)}
                </Text>
              </Flex>
              <Flex direction="column" gap="100">
                <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                  Modified
                </TextSubheading>
                <Text style={{ 
                  fontWeight: 'var(--sds-typography-weight-semibold)',
                  color: Object.keys(tokenUpdates).length > 0 ? 'var(--sds-color-text-brand-default)' : 'var(--sds-color-text-default-default)'
                } as React.CSSProperties}>
                  {Object.keys(tokenUpdates).length}
                </Text>
              </Flex>
              <Flex direction="column" gap="100">
                <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                  Categories
                </TextSubheading>
                <Text style={{ fontWeight: 'var(--sds-typography-weight-semibold)' } as React.CSSProperties}>
                  {categories.length}
                </Text>
              </Flex>
            </Flex>
            <TextSubheading style={{ color: 'var(--sds-color-text-default-tertiary)' } as React.CSSProperties}>
              Make precise adjustments to individual design tokens
            </TextSubheading>
          </Flex>
        </Flex>
      </Section>

      <Section padding="600">
        <Flex direction="column" gap="600" style={{ maxWidth: '1400px', margin: '0 auto' } as React.CSSProperties}>
          <Flex gap="600" style={{ minHeight: '60vh' } as React.CSSProperties}>
            {/* Token Controls */}
            <Flex 
              direction="column" 
              gap="400"
              style={{ 
                flex: showPreview ? '0 0 60%' : '1',
                background: 'var(--sds-color-background-default-default)',
                padding: 'var(--sds-size-space-600)',
                borderRadius: 'var(--sds-size-radius-200)',
                border: '1px solid var(--sds-color-border-default-default)'
              } as React.CSSProperties}
            >
              <TextHeading>Design Tokens</TextHeading>
              <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                Adjust individual tokens for precise control over your design system
              </TextSubheading>
              
              <Accordion>
                  {categories.map(category => {
                    const categoryData = parsedTokens?.[category];
                    const categoryTokens = categoryData?.tokens || [];
                    const collections = categoryData?.collections || {};
                    
                    return (
                      <AccordionItem key={category} title={category.charAt(0).toUpperCase() + category.slice(1)}>
                        <Flex 
                          alignPrimary="end" 
                          alignSecondary="center" 
                          style={{ marginBottom: 'var(--sds-size-space-200)' } as React.CSSProperties}
                        >
                          <Text 
                            style={{
                              background: 'var(--sds-color-background-neutral-tertiary)',
                              color: 'var(--sds-color-text-neutral-default)',
                              fontSize: 'var(--sds-typography-scale-01)',
                              padding: 'var(--sds-size-space-050) var(--sds-size-space-200)',
                              borderRadius: 'var(--sds-size-radius-full)',
                              minWidth: '20px',
                              textAlign: 'center'
                            } as React.CSSProperties}
                          >
                            {categoryTokens.length}
                          </Text>
                        </Flex>

                        {/* Nested accordion for variable collections */}
                        <Accordion>
                          {Object.entries(collections).map(([collectionName, collectionTokens]) => (
                            <AccordionItem key={collectionName} title={collectionName}>
                              <Flex 
                                alignPrimary="end" 
                                alignSecondary="center" 
                                style={{ marginBottom: 'var(--sds-size-space-200)' } as React.CSSProperties}
                              >
                                <Text 
                                  style={{
                                    background: 'var(--sds-color-background-brand-tertiary)',
                                    color: 'var(--sds-color-text-brand-default)',
                                    fontSize: 'var(--sds-typography-scale-01)',
                                    padding: 'var(--sds-size-space-050) var(--sds-size-space-150)',
                                    borderRadius: 'var(--sds-size-radius-100)',
                                    minWidth: '18px',
                                    textAlign: 'center'
                                  } as React.CSSProperties}
                                >
                                  {collectionTokens.length}
                                </Text>
                              </Flex>
                              
                              <Flex 
                                direction="column" 
                                gap="200" 
                                style={{ 
                                  padding: 'var(--sds-size-space-200) 0'
                                } as React.CSSProperties}
                              >
                                {sortTokensInCollection(collectionTokens).map((token: DesignToken) => (
                                  <TokenControl
                                    key={token.name}
                                    token={token}
                                    value={tokenUpdates[token.name] || token.value}
                                    onChange={(newValue) => handleTokenChange(token.name, newValue)}
                                    allTokens={Object.values(parsedTokens).flatMap(category => category.tokens)}
                                  />
                                ))}
                              </Flex>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </AccordionItem>
                    );
                  })}
                </Accordion>
            </Flex>

            {/* Preview Area */}
            {showPreview && (
              <Flex 
                direction="column" 
                gap="400"
                style={{ 
                  flex: '0 0 40%',
                  background: 'var(--sds-color-background-default-default)',
                  padding: 'var(--sds-size-space-600)',
                  borderRadius: 'var(--sds-size-radius-200)',
                  border: '1px solid var(--sds-color-border-default-default)',
                  overflow: 'auto'
                } as React.CSSProperties}
              >
                <TextHeading>Live Preview</TextHeading>
                <TextSubheading style={{ color: 'var(--sds-color-text-default-secondary)' } as React.CSSProperties}>
                  See your token changes applied in real-time
                </TextSubheading>
                
                <ComponentPreview 
                  customCSS={customCSS}
                  selectedComponents={['hero', 'pricing', 'product-grid', 'faqs', 'cards', 'dialogs', 'components']}
                />
              </Flex>
            )}
          </Flex>
        </Flex>
      </Section>
    </div>
  );
}

export default App; 