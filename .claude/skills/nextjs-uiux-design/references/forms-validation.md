# Forms & Validation Guide

## HTML5 Form Basics

### Semantic Form Structure

```html
<form>
  <fieldset>
    <legend>User Information</legend>

    <!-- Text input -->
    <div>
      <label for="name">Name:</label>
      <input
        id="name"
        type="text"
        name="name"
        required
        placeholder="Enter your name"
      />
    </div>

    <!-- Email input -->
    <div>
      <label for="email">Email:</label>
      <input
        id="email"
        type="email"
        name="email"
        required
      />
    </div>

    <!-- Select -->
    <div>
      <label for="country">Country:</label>
      <select id="country" name="country">
        <option value="">Select a country</option>
        <option value="us">United States</option>
        <option value="ca">Canada</option>
      </select>
    </div>

    <!-- Checkbox -->
    <div>
      <input type="checkbox" id="agree" name="agree" required />
      <label for="agree">I agree to the terms</label>
    </div>

    <!-- Radio buttons -->
    <div>
      <label>Subscription Type:</label>
      <input type="radio" id="free" name="type" value="free" />
      <label for="free">Free</label>
      <input type="radio" id="paid" name="type" value="paid" />
      <label for="paid">Paid</label>
    </div>

    <!-- Text area -->
    <div>
      <label for="message">Message:</label>
      <textarea id="message" name="message" rows="4"></textarea>
    </div>
  </fieldset>

  <button type="submit">Submit</button>
</form>
```

## Client-Side Validation

### HTML5 Attributes

```html
<input
  type="email"
  required
  minlength="8"
  maxlength="100"
  pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
/>

<input type="number" min="0" max="100" step="5" />
<input type="date" min="2024-01-01" max="2024-12-31" />
```

### React Form Validation

```tsx
'use client';

import { useState, FormEvent } from 'react';

interface FormData {
  email: string;
  password: string;
}

interface Errors {
  email?: string;
  password?: string;
}

export default function LoginForm() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Errors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Errors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Success
        console.log('Login successful');
      } else {
        setErrors({ email: 'Invalid credentials' });
      }
    } catch (error) {
      setErrors({ email: 'An error occurred' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          value={formData.email}
          onChange={e => setFormData({ ...formData, email: e.target.value })}
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
        />
        {errors.email && (
          <p id="email-error" className="error" role="alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          value={formData.password}
          onChange={e => setFormData({ ...formData, password: e.target.value })}
          aria-invalid={!!errors.password}
          aria-describedby="password-error"
        />
        {errors.password && (
          <p id="password-error" className="error" role="alert">
            {errors.password}
          </p>
        )}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

## React Hook Form

Efficient, flexible form handling with minimal re-renders.

### Setup

```bash
npm install react-hook-form
```

### Basic Usage

```tsx
'use client';

import { useForm } from 'react-hook-form';

interface FormInputs {
  email: string;
  password: string;
}

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormInputs>();

  const onSubmit = async (data: FormInputs) => {
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      console.log('Login successful');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label htmlFor="email">Email:</label>
        <input
          id="email"
          type="email"
          {...register('email', {
            required: 'Email is required',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Invalid email format',
            },
          })}
          aria-invalid={!!errors.email}
        />
        {errors.email && <span role="alert">{errors.email.message}</span>}
      </div>

      <div>
        <label htmlFor="password">Password:</label>
        <input
          id="password"
          type="password"
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters',
            },
          })}
          aria-invalid={!!errors.password}
        />
        {errors.password && <span role="alert">{errors.password.message}</span>}
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}
```

### Advanced Validation with Zod

```bash
npm install zod @hookform/resolvers
```

```tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type FormInputs = z.infer<typeof schema>;

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInputs>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormInputs) => {
    // Submit form
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <input {...register('email')} type="email" />
        {errors.email && <span>{errors.email.message}</span>}
      </div>
      <div>
        <input {...register('password')} type="password" />
        {errors.password && <span>{errors.password.message}</span>}
      </div>
      <div>
        <input {...register('confirmPassword')} type="password" />
        {errors.confirmPassword && <span>{errors.confirmPassword.message}</span>}
      </div>
      <button type="submit">Sign Up</button>
    </form>
  );
}
```

## Server-Side Validation

### API Route Validation

```ts
// app/api/signup/route.ts
import { z } from 'zod';

const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const user = userSchema.parse(data);

    // Save user to database
    return Response.json({ success: true });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return Response.json(
        { errors: error.flatten() },
        { status: 400 }
      );
    }

    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
```

## Form UX Patterns

### Loading States

```tsx
'use client';

import { useState } from 'react';

export default function Form() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Submit form
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" disabled={isSubmitting} />
      <button disabled={isSubmitting} aria-busy={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
```

### Real-Time Validation Feedback

```tsx
'use client';

import { useState } from 'react';

export default function PasswordInput() {
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState<'weak' | 'medium' | 'strong' | null>(null);

  const validatePassword = (value: string) => {
    if (value.length < 8) {
      setStrength('weak');
    } else if (value.length < 12 || !/[A-Z]/.test(value)) {
      setStrength('medium');
    } else {
      setStrength('strong');
    }
  };

  return (
    <div>
      <input
        type="password"
        value={password}
        onChange={e => {
          setPassword(e.target.value);
          validatePassword(e.target.value);
        }}
      />
      {strength && (
        <p className={`strength-${strength}`}>
          Password strength: {strength}
        </p>
      )}
    </div>
  );
}
```

### Success/Error States

```tsx
'use client';

import { useState } from 'react';

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export default function Form() {
  const [state, setState] = useState<SubmitState>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('submitting');

    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        body: new FormData(e.currentTarget),
      });

      if (response.ok) {
        setState('success');
        setMessage('Form submitted successfully!');
      } else {
        setState('error');
        setMessage('Something went wrong. Please try again.');
      }
    } catch {
      setState('error');
      setMessage('An error occurred. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {state === 'success' && (
        <div role="alert" className="success">
          {message}
        </div>
      )}
      {state === 'error' && (
        <div role="alert" className="error">
          {message}
        </div>
      )}
      <input type="text" disabled={state === 'submitting'} />
      <button disabled={state === 'submitting' || state === 'success'}>
        {state === 'submitting' ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
```

## Accessibility Checklist

- [ ] All inputs have associated labels
- [ ] Error messages linked with `aria-describedby`
- [ ] `aria-invalid` for invalid fields
- [ ] `aria-live` for dynamic validation feedback
- [ ] Required fields marked with `aria-required`
- [ ] Sufficient color contrast in error messages
- [ ] Keyboard navigation works completely
- [ ] Form landmarks and structure
- [ ] Loading states with `aria-busy`
- [ ] Success/error messages with `role="alert"`
