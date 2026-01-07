# Tailwind CSS Responsive Patterns

## Breakpoints Reference

Default Tailwind breakpoints:
- `sm`: 640px (tablet start)
- `md`: 768px (larger tablet)
- `lg`: 1024px (desktop)
- `xl`: 1280px (large desktop)
- `2xl`: 1536px (extra large)

### Custom Breakpoints

Configure in `tailwind.config.js`:
```js
module.exports = {
  theme: {
    screens: {
      'xs': '320px',  // Mobile
      'sm': '480px',  // Small mobile
      'md': '768px',  // Tablet
      'lg': '1024px', // Desktop
      'xl': '1280px', // Large desktop
      '2xl': '1536px' // Extra large
    }
  }
}
```

## Mobile-First Responsive Classes

### Layout: Grid
```html
<!-- Single column on mobile, 2 columns on tablet, 3 on desktop -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Layout: Flex
```html
<!-- Stack on mobile, row on desktop -->
<div class="flex flex-col lg:flex-row gap-4">
  <div class="flex-1">Sidebar</div>
  <div class="flex-1">Content</div>
</div>
```

## Typography Responsive Sizing

### Font Size with clamp
```html
<!-- Responsive heading -->
<h1 class="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  Responsive Title
</h1>
```

### Using @apply with Custom Sizes
```css
@layer components {
  @apply text-sm sm:text-base md:text-lg lg:text-xl;
}
```

## Spacing Responsive Patterns

### Padding
```html
<!-- 1rem on mobile, 2rem on desktop -->
<div class="p-4 md:p-8">
  Content with responsive padding
</div>
```

### Margin
```html
<!-- Different margins at breakpoints -->
<div class="mb-4 md:mb-6 lg:mb-8">
  Content
</div>
```

### Gap (Grid/Flex)
```html
<div class="grid grid-cols-2 gap-2 sm:gap-4 lg:gap-6">
  <!-- Grid items with responsive gap -->
</div>
```

## Navigation Menu Responsive

### Hamburger Menu Pattern
```html
<nav class="bg-white shadow-md">
  <div class="max-w-7xl mx-auto px-4">
    <!-- Hamburger button: visible on mobile only -->
    <button
      class="md:hidden p-2 rounded-md"
      id="menu-toggle"
    >
      ☰ Menu
    </button>

    <!-- Menu: hidden on mobile, visible on desktop -->
    <ul
      class="hidden md:flex flex-col md:flex-row gap-4 md:gap-6 py-4 md:py-0"
      id="menu"
    >
      <li><a href="#" class="hover:text-blue-600">Home</a></li>
      <li><a href="#" class="hover:text-blue-600">About</a></li>
      <li><a href="#" class="hover:text-blue-600">Services</a></li>
      <li><a href="#" class="hover:text-blue-600">Contact</a></li>
    </ul>
  </div>
</nav>
```

## Images Responsive

### Responsive Image with Tailwind
```html
<img
  class="w-full h-auto object-cover"
  src="image.jpg"
  alt="Description"
/>
```

### Image with Max-Width
```html
<div class="w-full md:max-w-2xl lg:max-w-4xl mx-auto">
  <img
    class="w-full h-auto"
    src="image.jpg"
    alt="Description"
  />
</div>
```

### Responsive Image Grid
```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
  <img class="w-full h-48 object-cover rounded-lg" src="img1.jpg" alt="1" />
  <img class="w-full h-48 object-cover rounded-lg" src="img2.jpg" alt="2" />
  <img class="w-full h-48 object-cover rounded-lg" src="img3.jpg" alt="3" />
</div>
```

## Forms Responsive

### Form Layout
```html
<form class="space-y-4 md:space-y-6">
  <div>
    <label class="block text-sm font-medium mb-1">Name</label>
    <input
      type="text"
      class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2"
    />
  </div>

  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label class="block text-sm font-medium mb-1">Email</label>
      <input type="email" class="w-full px-4 py-2 border rounded-lg" />
    </div>
    <div>
      <label class="block text-sm font-medium mb-1">Phone</label>
      <input type="tel" class="w-full px-4 py-2 border rounded-lg" />
    </div>
  </div>

  <button class="w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg">
    Submit
  </button>
</form>
```

## Cards Responsive

### Card Grid
```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="bg-white rounded-lg shadow-md p-6">
    <h3 class="text-lg font-semibold mb-2">Card Title</h3>
    <p class="text-gray-600">Card content goes here</p>
  </div>
  <!-- Repeat for more cards -->
</div>
```

## Hidden/Visible Responsive

### Show/Hide Elements
```html
<!-- Hidden on mobile, visible on desktop -->
<div class="hidden lg:block">
  Desktop-only content
</div>

<!-- Visible on mobile, hidden on desktop -->
<div class="lg:hidden">
  Mobile-only content
</div>
```

## Container Queries with Tailwind

Using `@container` directive:
```html
<div class="@container">
  <div class="text-base @md:text-lg @lg:text-xl">
    Responsive text based on container
  </div>
</div>
```

Configure in `tailwind.config.js`:
```js
module.exports = {
  plugins: [
    require('@tailwindcss/container-queries'),
  ],
}
```

## Touch-Friendly UI

### Button Sizing
```html
<!-- Min 44x44px touch target -->
<button class="px-4 py-3 md:px-6 md:py-2 bg-blue-600 text-white rounded-lg">
  Touch-friendly Button
</button>

<!-- Large button for mobile -->
<button class="w-full md:w-auto px-4 py-3 bg-blue-600 text-white">
  Full-width on mobile
</button>
```

### Link Touch Target
```html
<a href="#" class="block py-3 px-4 hover:bg-gray-100 md:inline">
  Touch-friendly Link
</a>
```

## Responsive Aspect Ratio

### Image Aspect Ratio
```html
<div class="aspect-video bg-gray-200">
  <img class="w-full h-full object-cover" src="image.jpg" alt="" />
</div>

<div class="aspect-square bg-gray-200">
  <img class="w-full h-full object-cover" src="image.jpg" alt="" />
</div>
```

## Example: Complete Responsive Page

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body>
  <!-- Navigation -->
  <nav class="bg-white shadow">
    <div class="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
      <div class="font-bold text-lg">Logo</div>
      <button class="md:hidden">☰</button>
      <ul class="hidden md:flex gap-6">
        <li><a href="#" class="hover:text-blue-600">Home</a></li>
        <li><a href="#" class="hover:text-blue-600">About</a></li>
      </ul>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 md:py-24">
    <div class="max-w-6xl mx-auto px-4 text-center">
      <h1 class="text-3xl md:text-5xl font-bold mb-4">
        Welcome to Our Site
      </h1>
      <p class="text-lg md:text-xl mb-8">
        Responsive design that works on all devices
      </p>
      <button class="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold">
        Get Started
      </button>
    </div>
  </section>

  <!-- Content Grid -->
  <section class="max-w-6xl mx-auto px-4 py-12 md:py-20">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <div class="bg-white rounded-lg shadow-lg p-6">
        <h3 class="text-xl font-semibold mb-4">Feature 1</h3>
        <p class="text-gray-600">Description of feature</p>
      </div>
      <!-- Repeat for more features -->
    </div>
  </section>
</body>
</html>
```

## Best Practices

1. **Use lowercase breakpoint names**: `md:`, not `MD:`
2. **Mobile-first approach**: Base styles for mobile, add larger screen rules
3. **Use consistent spacing scale**: Based on Tailwind defaults or custom theme
4. **Test all breakpoints**: Don't assume it works without testing
5. **Use responsive prefixes**: `sm:`, `md:`, `lg:`, `xl:`, `2xl:`
6. **Avoid over-nesting**: Keep responsive classes readable
7. **Group responsive variants**: Keep related breakpoint changes together
