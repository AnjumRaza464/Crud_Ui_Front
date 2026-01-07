# Design Systems & Component Libraries

## Design System Foundation

A design system is a set of reusable components, patterns, and guidelines that enable teams to design and build consistent products.

### Core Components

**Atoms** (smallest units):
- Buttons
- Inputs
- Labels
- Icons

**Molecules** (simple combinations):
- Input with label
- Button group
- Form field

**Organisms** (complex combinations):
- Form
- Navigation
- Header

**Templates** (page layouts):
- Article template
- Product listing template
- Dashboard template

**Pages** (instances with content):
- Article page
- Product page
- Dashboard page

## Design Tokens

Define consistent values for reuse:

```json
{
  "colors": {
    "primary": "#0070f3",
    "secondary": "#ff0080",
    "success": "#13a538",
    "error": "#cc0000",
    "warning": "#f6a619",
    "text": {
      "primary": "#111111",
      "secondary": "#666666",
      "disabled": "#cccccc"
    },
    "background": {
      "primary": "#ffffff",
      "secondary": "#f8f8f8",
      "tertiary": "#f0f0f0"
    }
  },
  "typography": {
    "font-family": {
      "base": "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      "mono": "'Monaco', 'Menlo', monospace"
    },
    "font-size": {
      "xs": "12px",
      "sm": "14px",
      "base": "16px",
      "lg": "18px",
      "xl": "20px",
      "2xl": "24px"
    },
    "font-weight": {
      "regular": 400,
      "medium": 500,
      "bold": 700
    },
    "line-height": {
      "tight": 1.2,
      "normal": 1.5,
      "relaxed": 1.75
    }
  },
  "spacing": {
    "0": "0px",
    "2": "2px",
    "4": "4px",
    "8": "8px",
    "12": "12px",
    "16": "16px",
    "24": "24px",
    "32": "32px",
    "48": "48px",
    "64": "64px"
  },
  "shadows": {
    "sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    "md": "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
    "lg": "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    "xl": "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
  },
  "border-radius": {
    "none": "0px",
    "sm": "4px",
    "md": "8px",
    "lg": "12px",
    "full": "9999px"
  }
}
```

## Component Library Structure

```
components/
├── Button.tsx          # Reusable button
├── Button.module.css   # Button styles
├── Input.tsx           # Reusable input
├── Input.module.css
├── Card.tsx            # Card component
├── Card.module.css
├── Form/
│   ├── Form.tsx        # Form wrapper
│   ├── FormField.tsx   # Field with label & error
│   └── Form.module.css
└── Typography/
    ├── Heading.tsx
    ├── Text.tsx
    └── Typography.module.css
```

## Building Reusable Components

### Button Component

```tsx
// components/Button.tsx
import { ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  isLoading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  isLoading = false,
  onClick,
  type = 'button'
}: ButtonProps) {
  return (
    <button
      className={`
        ${styles.button}
        ${styles[variant]}
        ${styles[size]}
        ${disabled || isLoading ? styles.disabled : ''}
      `}
      disabled={disabled || isLoading}
      onClick={onClick}
      type={type}
      aria-busy={isLoading}
    >
      {isLoading ? <span className={styles.loader} /> : children}
    </button>
  );
}
```

```css
/* components/Button.module.css */
.button {
  font-family: var(--font-family-base);
  font-weight: 500;
  border: none;
  border-radius: var(--border-radius-md);
  cursor: pointer;
  transition: all 0.2s ease;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* Sizes */
.sm {
  padding: 8px 16px;
  font-size: var(--font-size-sm);
  min-height: 32px;
}

.md {
  padding: 12px 24px;
  font-size: var(--font-size-base);
  min-height: 40px;
}

.lg {
  padding: 16px 32px;
  font-size: var(--font-size-lg);
  min-height: 48px;
}

/* Variants */
.primary {
  background-color: var(--color-primary);
  color: white;
}

.primary:hover:not(.disabled) {
  background-color: #0056b3;
  box-shadow: var(--shadow-md);
}

.secondary {
  background-color: var(--color-secondary);
  color: white;
}

.outline {
  background-color: transparent;
  border: 2px solid var(--color-primary);
  color: var(--color-primary);
}

.danger {
  background-color: var(--color-error);
  color: white;
}

.disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.loader {
  display: inline-block;
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
```

### Form Field Component

```tsx
// components/Form/FormField.tsx
import { ReactNode } from 'react';
import styles from './Form.module.css';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}

export default function FormField({
  label,
  error,
  required,
  children,
  hint
}: FormFieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>

      {children}

      {hint && !error && <p className={styles.hint}>{hint}</p>}
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

## Component Documentation

Create documentation for each component:

```markdown
# Button Component

## Description
Reusable button component with multiple variants and sizes.

## Props
- `variant`: 'primary' | 'secondary' | 'outline' | 'danger' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `disabled`: boolean (default: false)
- `isLoading`: boolean (default: false)
- `onClick`: () => void
- `type`: 'button' | 'submit' | 'reset' (default: 'button')

## Usage

### Primary Button
\`\`\`tsx
<Button onClick={() => handleClick()}>
  Click Me
</Button>
\`\`\`

### Loading State
\`\`\`tsx
<Button isLoading>
  Submitting...
</Button>
\`\`\`

### Danger Button
\`\`\`tsx
<Button variant="danger" onClick={() => deleteItem()}>
  Delete
</Button>
\`\`\`

## Accessibility
- Proper `aria-busy` attribute when loading
- Clear focus state
- Minimum 44x44px touch target
```

## Theme Implementation

### CSS Variables Approach

```css
/* tokens.css */
:root {
  --color-primary: #0070f3;
  --color-secondary: #ff0080;
  --font-size-base: 16px;
  --spacing-md: 16px;
  --border-radius-md: 8px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --color-primary: #3291ff;
    --color-secondary: #ff0080;
  }
}
```

### CSS-in-JS Approach

```tsx
// styles/theme.ts
export const theme = {
  colors: {
    primary: '#0070f3',
    secondary: '#ff0080',
    text: '#111',
    bg: '#fff',
  },
  spacing: {
    sm: '8px',
    md: '16px',
    lg: '24px',
  },
  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  },
};

// components/Button.tsx
import styled from 'styled-components';
import { theme } from '../styles/theme';

const StyledButton = styled.button`
  background-color: ${theme.colors.primary};
  padding: ${theme.spacing.md};
`;
```

## Component Patterns

### Compound Components

```tsx
// Card component family
<Card>
  <Card.Header>
    <Card.Title>Title</Card.Title>
  </Card.Header>
  <Card.Body>
    Content
  </Card.Body>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

### Render Props Pattern

```tsx
<DataList
  data={items}
  render={(item) => <div>{item.name}</div>}
/>
```

### Composition

```tsx
<Flex direction="column" gap="md" align="center">
  <Heading>Title</Heading>
  <Text>Description</Text>
  <Button>Action</Button>
</Flex>
```

## Version Control & Distribution

### Publishing Components
- Publish to npm as a package
- Semantic versioning (MAJOR.MINOR.PATCH)
- Changelog documentation
- TypeScript types included
- ESM and CommonJS support

### Breaking Changes
- Major version bump
- Clear migration guide
- Deprecation warnings in minor versions
