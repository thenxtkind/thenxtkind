# NXTKIND Testing Guide

## Overview
This guide provides comprehensive information about the testing strategy, setup, and execution for the NXTKIND application.

## Test Structure

### Test Categories

#### 1. Unit Tests
- **Location**: `src/**/__tests__/*.test.tsx`
- **Purpose**: Test individual components and functions in isolation
- **Coverage**: Authentication context, form components, utility functions

#### 2. Integration Tests
- **Location**: `src/__tests__/integration/`
- **Purpose**: Test complete user flows and component interactions
- **Coverage**: Authentication flows, form submissions, navigation

#### 3. Accessibility Tests
- **Location**: `src/__tests__/accessibility/`
- **Purpose**: Ensure WCAG compliance and accessibility standards
- **Coverage**: Screen reader compatibility, keyboard navigation, color contrast

#### 4. Component Tests
- **Location**: `src/components/__tests__/`
- **Purpose**: Test Material Design components and UI elements
- **Coverage**: Slider, forms, navigation, interactive elements

## Running Tests

### Quick Start
```bash
# Run all tests
npm run test:all

# Run specific test categories
npm run test:unit
npm run test:integration
npm run test:accessibility

# Run with coverage
npm run test:coverage

# Run in watch mode
npm run test:watch
```

### Test Runner Script
```bash
# Comprehensive test suite
npm run test:runner

# Run specific categories
npm run test:runner -- --unit
npm run test:runner -- --integration
npm run test:runner -- --accessibility

# Run with coverage
npm run test:runner -- --coverage
```

## Test Files

### Authentication Tests
- **WixContext.test.tsx**: Tests authentication context and methods
- **Login Page Tests**: Complete login flow testing
- **Signup Page Tests**: Registration flow testing
- **Integration Tests**: End-to-end authentication flows

### Component Tests
- **Slider.test.tsx**: Material Design slider component
- **Form Tests**: Input validation and user interactions
- **Navigation Tests**: Menu and routing functionality

### Accessibility Tests
- **WCAG Compliance**: Automated accessibility testing
- **Keyboard Navigation**: Tab order and keyboard interactions
- **Screen Reader**: ARIA labels and semantic structure

## Test Configuration

### Jest Configuration
- **Environment**: jsdom for DOM testing
- **Setup**: Custom setup file with mocks and utilities
- **Coverage**: 80% threshold for all metrics
- **Timeout**: 10 seconds for complex tests

### Mocking Strategy
- **Next.js**: Router, Image, and Link components
- **Wix SDK**: Authentication methods and responses
- **External APIs**: Network requests and responses
- **Browser APIs**: Local storage, cookies, timers

## Writing Tests

### Test Structure
```typescript
describe('Component Name', () => {
  beforeEach(() => {
    // Setup before each test
  });

  afterEach(() => {
    // Cleanup after each test
  });

  it('should do something specific', async () => {
    // Test implementation
  });
});
```

### Best Practices
1. **Descriptive Test Names**: Use clear, specific test descriptions
2. **Arrange-Act-Assert**: Structure tests with clear phases
3. **Mock External Dependencies**: Isolate components under test
4. **Test User Interactions**: Focus on user behavior, not implementation
5. **Accessibility First**: Include accessibility in all component tests

### Example Test
```typescript
it('should handle successful login', async () => {
  const user = userEvent.setup();
  mockLogin.mockResolvedValue({ success: true });

  render(<LoginPage />);

  await user.type(screen.getByLabelText('Email Address'), 'test@example.com');
  await user.type(screen.getByLabelText('Password'), 'password123');
  await user.click(screen.getByRole('button', { name: 'Sign In' }));

  await waitFor(() => {
    expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
  });
});
```

## Coverage Requirements

### Minimum Coverage Thresholds
- **Statements**: 80%
- **Branches**: 80%
- **Functions**: 80%
- **Lines**: 80%

### Coverage Reports
```bash
# Generate coverage report
npm run test:coverage

# View coverage in browser
open coverage/lcov-report/index.html
```

## Continuous Integration

### GitHub Actions
Tests run automatically on:
- Pull requests
- Push to main branch
- Scheduled runs

### Quality Gates
- All tests must pass
- Coverage thresholds must be met
- No accessibility violations
- No linting errors

## Debugging Tests

### Common Issues
1. **Async Operations**: Use `waitFor` for async state changes
2. **Mocking**: Ensure mocks are properly configured
3. **Timers**: Use `jest.useFakeTimers()` for timer-based tests
4. **DOM Queries**: Use accessible queries when possible

### Debug Commands
```bash
# Run specific test file
npm test -- Slider.test.tsx

# Run tests with verbose output
npm test -- --verbose

# Run tests matching pattern
npm test -- --testNamePattern="login"
```

## Test Data

### Mock Data
- **Users**: Test user credentials and profiles
- **Products**: Sample product data
- **API Responses**: Mock authentication responses
- **Error Scenarios**: Various error conditions

### Test Utilities
- **Custom Render**: Wrapper with providers
- **Mock Functions**: Reusable mock implementations
- **Test Data**: Consistent test data sets

## Accessibility Testing

### Automated Testing
- **jest-axe**: Automated accessibility testing
- **WCAG 2.1 AA**: Compliance checking
- **Color Contrast**: Automated contrast validation

### Manual Testing
- **Keyboard Navigation**: Tab order and focus management
- **Screen Reader**: VoiceOver, NVDA compatibility
- **Touch Interactions**: Mobile accessibility

## Performance Testing

### Component Performance
- **Render Time**: Component rendering performance
- **Memory Usage**: Memory leak detection
- **Bundle Size**: Code splitting effectiveness

### User Experience
- **Loading States**: Proper loading indicators
- **Error Handling**: Graceful error recovery
- **Responsive Design**: Cross-device compatibility

## Maintenance

### Regular Updates
- **Dependencies**: Keep testing libraries updated
- **Test Data**: Refresh test data regularly
- **Coverage**: Monitor and improve coverage
- **Accessibility**: Stay current with standards

### Test Review
- **Code Reviews**: Include test changes in reviews
- **Test Quality**: Regular test quality assessment
- **Performance**: Monitor test execution time
- **Maintenance**: Remove obsolete tests

## Troubleshooting

### Common Problems
1. **Test Timeouts**: Increase timeout for complex tests
2. **Mock Issues**: Verify mock configurations
3. **Environment**: Check test environment setup
4. **Dependencies**: Ensure all dependencies are installed

### Getting Help
- **Documentation**: Check this guide first
- **Issues**: Create GitHub issues for bugs
- **Discussions**: Use GitHub discussions for questions
- **Community**: Join testing community forums

## Resources

### Documentation
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [Testing Library](https://testing-library.com/docs/)
- [Accessibility Testing](https://www.w3.org/WAI/test-evaluate/)

### Tools
- [jest-axe](https://github.com/nickcolley/jest-axe)
- [User Event](https://testing-library.com/docs/user-event/intro/)
- [MSW](https://mswjs.io/) (for API mocking)

### Best Practices
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
- [Accessibility Testing](https://web.dev/accessibility-testing/)
- [Material Design Testing](https://material.io/design/testing/)
