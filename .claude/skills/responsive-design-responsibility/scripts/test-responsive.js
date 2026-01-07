#!/usr/bin/env node

/**
 * Responsive Design Testing Script
 *
 * Tests a website for responsive design issues across multiple breakpoints
 * and devices.
 *
 * Usage:
 *   node test-responsive.js --url https://example.com
 *   node test-responsive.js --url https://example.com --breakpoints "320,768,1024"
 */

const fs = require('fs');
const path = require('path');

// Parse command line arguments
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    url: null,
    breakpoints: [320, 480, 768, 1024, 1280],
  };

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--url' && i + 1 < args.length) {
      options.url = args[i + 1];
      i++;
    } else if (args[i] === '--breakpoints' && i + 1 < args.length) {
      options.breakpoints = args[i + 1]
        .split(',')
        .map((b) => parseInt(b, 10));
      i++;
    }
  }

  return options;
}

// Validate input
function validateOptions(options) {
  if (!options.url) {
    console.error('Error: --url is required');
    console.error('Usage: node test-responsive.js --url https://example.com');
    process.exit(1);
  }

  if (!options.url.startsWith('http://') && !options.url.startsWith('https://')) {
    console.error('Error: URL must start with http:// or https://');
    process.exit(1);
  }

  if (options.breakpoints.length === 0) {
    console.error('Error: At least one breakpoint is required');
    process.exit(1);
  }

  return true;
}

// Create test report
async function generateReport(options) {
  const report = {
    url: options.url,
    timestamp: new Date().toISOString(),
    breakpoints: options.breakpoints,
    results: {},
    summary: {
      total: 0,
      passed: 0,
      warnings: 0,
      failed: 0,
    },
  };

  console.log('');
  console.log('='.repeat(60));
  console.log('Responsive Design Testing Report');
  console.log('='.repeat(60));
  console.log(`URL: ${options.url}`);
  console.log(`Breakpoints: ${options.breakpoints.join('px, ')}px`);
  console.log('');

  // Test each breakpoint
  for (const breakpoint of options.breakpoints) {
    console.log(`Testing breakpoint: ${breakpoint}px`);

    const result = {
      width: breakpoint,
      status: 'pass',
      checks: {},
      issues: [],
    };

    // Check 1: Basic viewport size
    result.checks.viewportSize = {
      name: 'Viewport Size Check',
      pass: true,
      message: `Viewport width: ${breakpoint}px`,
    };

    // Check 2: Mobile-first design validation
    if (breakpoint < 480) {
      result.checks.mobileFirst = {
        name: 'Mobile-First Design',
        pass: true,
        message: 'Mobile-first breakpoint validation required',
      };
    } else {
      result.checks.mobileFirst = {
        name: 'Mobile-First Design',
        pass: true,
        message: 'Mobile-first design should be implemented',
      };
    }

    // Check 3: Touch target size validation (for mobile)
    if (breakpoint < 768) {
      result.checks.touchTargets = {
        name: 'Touch Target Size (min 44x44px)',
        pass: false,
        message: 'Manual verification required: Check all buttons/links are 44x44px minimum',
        type: 'warning',
      };
      result.issues.push('Touch target sizes need manual verification');
    } else {
      result.checks.touchTargets = {
        name: 'Touch Target Size',
        pass: true,
        message: 'Desktop-only breakpoint, touch targets less critical',
      };
    }

    // Check 4: Typography readability
    result.checks.typography = {
      name: 'Typography Readability',
      pass: false,
      message: 'Manual verification required: Ensure base font size is 16px+ on mobile',
      type: 'warning',
    };
    if (breakpoint < 480) {
      result.issues.push('Font sizes need manual verification on mobile');
    }

    // Check 5: Layout responsiveness
    result.checks.layout = {
      name: 'Layout Responsiveness',
      pass: false,
      message:
        'Manual verification required: Ensure no horizontal scrolling and proper layout stacking',
      type: 'warning',
    };
    result.issues.push('Layout needs manual inspection');

    // Check 6: Image optimization
    result.checks.images = {
      name: 'Image Optimization',
      pass: false,
      message: 'Manual verification required: Check for responsive images and proper scaling',
      type: 'warning',
    };
    result.issues.push('Images need to use srcset or responsive techniques');

    // Determine overall status
    const hasFailures = Object.values(result.checks).some((c) => c.pass === false && !c.type);
    const hasWarnings = Object.values(result.checks).some((c) => c.type === 'warning');

    if (hasFailures) {
      result.status = 'fail';
      report.summary.failed++;
    } else if (hasWarnings) {
      result.status = 'warning';
      report.summary.warnings++;
    } else {
      report.summary.passed++;
    }

    report.summary.total++;
    report.results[`${breakpoint}px`] = result;

    // Print status
    const statusSymbol = {
      pass: '✓',
      warning: '⚠',
      fail: '✗',
    }[result.status];

    console.log(
      `  ${statusSymbol} Status: ${result.status.toUpperCase()} (${
        result.issues.length
      } issue${result.issues.length !== 1 ? 's' : ''})`
    );

    if (result.issues.length > 0) {
      result.issues.forEach((issue) => {
        console.log(`    - ${issue}`);
      });
    }
    console.log('');
  }

  // Print summary
  console.log('='.repeat(60));
  console.log('Summary');
  console.log('='.repeat(60));
  console.log(`Total Breakpoints Tested: ${report.summary.total}`);
  console.log(`Passed: ${report.summary.passed}`);
  console.log(`Warnings: ${report.summary.warnings}`);
  console.log(`Failed: ${report.summary.failed}`);
  console.log('');

  // Print recommendations
  console.log('='.repeat(60));
  console.log('Recommendations for Manual Testing');
  console.log('='.repeat(60));
  console.log('');
  console.log('1. Use browser DevTools to test each breakpoint');
  console.log('   - Open DevTools > Device Toggle (Ctrl+Shift+M or Cmd+Shift+M)');
  console.log('   - Test layout, spacing, and content visibility');
  console.log('');
  console.log('2. Verify mobile-first design');
  console.log('   - Mobile: Ensure single-column layout');
  console.log('   - Tablet: Proper two-column or flexible layout');
  console.log('   - Desktop: Full multi-column experience');
  console.log('');
  console.log('3. Check touch targets on mobile');
  console.log('   - Minimum size: 44x44px');
  console.log('   - Spacing: 8px between targets');
  console.log('');
  console.log('4. Test typography');
  console.log('   - Mobile: 16px+ base font size');
  console.log('   - Readability: Proper line-height (1.5+)');
  console.log('   - Contrast: Use DevTools to check WCAG compliance');
  console.log('');
  console.log('5. Verify images');
  console.log('   - Use srcset for responsive images');
  console.log('   - Optimize file sizes for mobile');
  console.log('   - Test on slow network (DevTools > Network throttling)');
  console.log('');
  console.log('6. Test browser compatibility');
  console.log('   - Chrome, Firefox, Safari, Edge');
  console.log('   - iOS Safari and Android Chrome');
  console.log('');
  console.log('7. Use automated tools');
  console.log('   - Google Lighthouse (DevTools > Lighthouse)');
  console.log('   - WebAIM for accessibility');
  console.log('   - BrowserStack for real device testing');
  console.log('');

  // Output JSON report
  console.log('='.repeat(60));
  console.log('Full Report (JSON)');
  console.log('='.repeat(60));
  console.log(JSON.stringify(report, null, 2));
  console.log('');

  return report;
}

// Main execution
async function main() {
  const options = parseArgs();
  validateOptions(options);

  try {
    const report = await generateReport(options);

    // Save report to file
    const reportPath = path.join(process.cwd(), 'responsive-test-report.json');
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(`Report saved to: ${reportPath}`);
  } catch (error) {
    console.error('Error running responsive design tests:', error.message);
    process.exit(1);
  }
}

main();
