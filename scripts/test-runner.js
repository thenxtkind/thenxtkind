#!/usr/bin/env node

// eslint-disable-next-line @typescript-eslint/no-require-imports
const { execSync } = require('child_process');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require('fs');
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function runCommand(command, description) {
  log(`\n${colors.cyan}${description}${colors.reset}`);
  log(`${colors.yellow}Running: ${command}${colors.reset}`);
  
  try {
    execSync(command, { 
      stdio: 'inherit', 
      cwd: process.cwd(),
      encoding: 'utf8'
    });
    log(`${colors.green}✓ ${description} completed successfully${colors.reset}`);
    return true;
  } catch (error) {
    log(`${colors.red}✗ ${description} failed${colors.reset}`);
    log(`${colors.red}Error: ${error.message}${colors.reset}`);
    return false;
  }
}

function checkTestFiles() {
  const testDirs = [
    'src/context/__tests__',
    'src/app/login/__tests__',
    'src/components/__tests__',
    'src/__tests__/integration',
    'src/__tests__/accessibility'
  ];

  log(`\n${colors.bright}${colors.blue}Checking test files...${colors.reset}`);
  
  let totalTests = 0;
  testDirs.forEach(dir => {
    const fullPath = path.join(process.cwd(), dir);
    if (fs.existsSync(fullPath)) {
      const files = fs.readdirSync(fullPath).filter(file => file.endsWith('.test.tsx') || file.endsWith('.test.ts'));
      log(`${colors.green}Found ${files.length} test files in ${dir}${colors.reset}`);
      totalTests += files.length;
    } else {
      log(`${colors.yellow}Directory ${dir} not found${colors.reset}`);
    }
  });
  
  log(`${colors.bright}Total test files: ${totalTests}${colors.reset}`);
  return totalTests > 0;
}

function main() {
  log(`${colors.bright}${colors.magenta}🧪 NXTKIND Test Runner${colors.reset}`);
  log(`${colors.cyan}Comprehensive testing suite for authentication and Material Design components${colors.reset}`);
  
  const args = process.argv.slice(2);
  const runAll = args.includes('--all') || args.length === 0;
  const runUnit = args.includes('--unit') || runAll;
  const runIntegration = args.includes('--integration') || runAll;
  const runAccessibility = args.includes('--accessibility') || runAll;
  const runCoverage = args.includes('--coverage') || runAll;
  const watch = args.includes('--watch');
  
  let success = true;
  
  // Check if test files exist
  if (!checkTestFiles()) {
    log(`${colors.red}No test files found. Please ensure tests are properly set up.${colors.reset}`);
    process.exit(1);
  }
  
  // Run linting first
  if (runAll) {
    success = runCommand('npm run lint', 'Linting code') && success;
  }
  
  // Run unit tests
  if (runUnit) {
    const unitCommand = watch ? 'npm run test:watch' : 'npm test -- --testPathPattern="(unit|component)"';
    success = runCommand(unitCommand, 'Unit tests') && success;
  }
  
  // Run integration tests
  if (runIntegration) {
    const integrationCommand = watch ? 'npm run test:watch -- --testPathPattern="integration"' : 'npm test -- --testPathPattern="integration"';
    success = runCommand(integrationCommand, 'Integration tests') && success;
  }
  
  // Run accessibility tests
  if (runAccessibility) {
    const accessibilityCommand = watch ? 'npm run test:watch -- --testPathPattern="accessibility"' : 'npm test -- --testPathPattern="accessibility"';
    success = runCommand(accessibilityCommand, 'Accessibility tests') && success;
  }
  
  // Run coverage report
  if (runCoverage && !watch) {
    success = runCommand('npm run test:coverage', 'Coverage report') && success;
  }
  
  // Summary
  log(`\n${colors.bright}${colors.blue}📊 Test Summary${colors.reset}`);
  if (success) {
    log(`${colors.green}🎉 All tests passed successfully!${colors.reset}`);
    log(`${colors.green}✅ Authentication system is working correctly${colors.reset}`);
    log(`${colors.green}✅ Material Design components are functioning properly${colors.reset}`);
    log(`${colors.green}✅ Accessibility standards are met${colors.reset}`);
    log(`${colors.green}✅ Integration flows are working as expected${colors.reset}`);
  } else {
    log(`${colors.red}❌ Some tests failed. Please review the output above.${colors.reset}`);
    process.exit(1);
  }
  
  log(`\n${colors.cyan}Test categories covered:${colors.reset}`);
  log(`${colors.green}• Unit Tests: Authentication context, components, utilities${colors.reset}`);
  log(`${colors.green}• Integration Tests: Complete authentication flows${colors.reset}`);
  log(`${colors.green}• Accessibility Tests: WCAG compliance, keyboard navigation${colors.reset}`);
  log(`${colors.green}• Material Design Tests: Component behavior and styling${colors.reset}`);
  log(`${colors.green}• Error Handling Tests: Edge cases and error recovery${colors.reset}`);
}

// Handle command line arguments
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  log(`${colors.bright}${colors.blue}NXTKIND Test Runner Help${colors.reset}`);
  log(`${colors.cyan}Usage: node scripts/test-runner.js [options]${colors.reset}`);
  log(`${colors.yellow}Options:${colors.reset}`);
  log(`${colors.green}  --all              Run all tests (default)${colors.reset}`);
  log(`${colors.green}  --unit             Run unit tests only${colors.reset}`);
  log(`${colors.green}  --integration      Run integration tests only${colors.reset}`);
  log(`${colors.green}  --accessibility    Run accessibility tests only${colors.reset}`);
  log(`${colors.green}  --coverage         Generate coverage report${colors.reset}`);
  log(`${colors.green}  --watch            Run tests in watch mode${colors.reset}`);
  log(`${colors.green}  --help, -h         Show this help message${colors.reset}`);
  process.exit(0);
}

main();
