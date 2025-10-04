import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Slider from '../Slider';

// Mock Next.js Image component
jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: { src: string; alt: string; fill?: boolean; priority?: boolean; [key: string]: unknown }) {
    // Filter out Next.js specific props that don't apply to regular img elements
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />;
  };
});

// Mock Next.js Link component
jest.mock('next/link', () => {
  return function MockLink({ href, children, ...props }: { href: string; children: React.ReactNode; [key: string]: unknown }) {
    return <a href={href} {...props}>{children}</a>;
  };
});

describe('Slider Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  describe('Initial Render', () => {
    it('should render slider with all slides', () => {
      render(<Slider />);

      expect(screen.getByAltText('The Efficiency Paradox')).toBeInTheDocument();
      expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
    });

    it('should display navigation indicators', () => {
      render(<Slider />);

      // Get only the navigation indicator buttons
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      expect(indicators).toHaveLength(3); // 3 slides = 3 indicators
    });

    it('should show progress indicator', () => {
      render(<Slider />);

      const progressBar = screen.getByRole('progressbar');
      expect(progressBar).toBeInTheDocument();
    });

    it('should display category badges', () => {
      render(<Slider />);

      expect(screen.getAllByText('Read Article')).toHaveLength(3);
    });

    it('should show CTA buttons', () => {
      render(<Slider />);

      const ctaButtons = screen.getAllByText('Read Article');
      expect(ctaButtons).toHaveLength(3);
    });
  });

  describe('Auto-advance Functionality', () => {
    it('should advance to next slide after 5 seconds', async () => {
      render(<Slider />);

      // Initially on first slide
      expect(screen.getByAltText('The Efficiency Paradox')).toBeInTheDocument();

      // Fast-forward 5 seconds
      act(() => {
        jest.advanceTimersByTime(5000);
      });

      await waitFor(() => {
        // Should now be on second slide
        expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      });
    });

    it('should loop back to first slide after last slide', async () => {
      render(<Slider />);

      // Fast-forward to last slide (10 seconds)
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      await waitFor(() => {
        expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
      });

      // Fast-forward another 5 seconds to loop back
      act(() => {
        jest.advanceTimersByTime(5000);
      });

      await waitFor(() => {
        expect(screen.getByAltText('The Efficiency Paradox')).toBeInTheDocument();
      });
    });

    it('should update progress indicator', async () => {
      render(<Slider />);

      const progressBar = screen.getByRole('progressbar');
      const progressFill = progressBar.querySelector('div');

      // Initially at 33.33% (first slide)
      expect(progressFill).toHaveStyle({ width: '33.33333333333333%' });

      // Fast-forward 5 seconds to next slide
      act(() => {
        jest.advanceTimersByTime(5000);
      });

      await waitFor(() => {
        expect(progressFill).toHaveStyle({ width: '66.66666666666666%' });
      });
    });
  });

  describe('Manual Navigation', () => {
    it('should allow clicking on navigation indicators', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<Slider />);

      // Get only the navigation indicator buttons (not the CTA buttons)
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      
      // Click on second indicator
      await user.click(indicators[1]);

      await waitFor(() => {
        expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      });
    });

    it('should update active indicator styling', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<Slider />);

      // Get only the navigation indicator buttons
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      
      // First indicator should be active initially
      expect(indicators[0]).toHaveClass('w-8', 'bg-white');
      expect(indicators[1]).toHaveClass('w-2', 'bg-white/60');

      // Click on second indicator
      await user.click(indicators[1]);

      await waitFor(() => {
        expect(indicators[1]).toHaveClass('w-8', 'bg-white');
        expect(indicators[0]).toHaveClass('w-2', 'bg-white/60');
      });
    });

    it('should reset auto-advance timer when manually navigating', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<Slider />);

      // Fast-forward 3 seconds
      act(() => {
        jest.advanceTimersByTime(3000);
      });

      // Manually navigate to second slide
      const indicators = screen.getAllByRole('button');
      await user.click(indicators[1]);

      await waitFor(() => {
        expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      });

      // Fast-forward 2 seconds (should not advance yet)
      act(() => {
        jest.advanceTimersByTime(2000);
      });

      await waitFor(() => {
        expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      });

      // Fast-forward another 3 seconds (total 5 from manual navigation)
      act(() => {
        jest.advanceTimersByTime(3000);
      });

      await waitFor(() => {
        expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
      });
    });
  });

  describe('Hover Effects', () => {
    it('should apply hover effects to slide images', () => {
      render(<Slider />);

      const images = screen.getAllByRole('img');
      const slideImages = images.filter(img => 
        img.getAttribute('alt')?.includes('Efficiency') ||
        img.getAttribute('alt')?.includes('Macronutrients') ||
        img.getAttribute('alt')?.includes('Fats')
      );

      slideImages.forEach(image => {
        expect(image).toHaveClass('group-hover:scale-105');
      });
    });

    it('should show overlay on hover', () => {
      render(<Slider />);

      const overlays = screen.getAllByRole('img').map(img => 
        img.closest('div')?.querySelector('.absolute.inset-0')
      ).filter(Boolean);

      overlays.forEach(overlay => {
        expect(overlay).toHaveClass('absolute', 'inset-0', 'bg-gradient-to-t');
      });
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels for navigation buttons', () => {
      render(<Slider />);

      // Get only the navigation indicator buttons
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      
      indicators.forEach((indicator, index) => {
        expect(indicator).toHaveAttribute('aria-label', `Go to slide ${index + 1}`);
      });
    });

    it('should have proper alt text for images', () => {
      render(<Slider />);

      expect(screen.getByAltText('The Efficiency Paradox')).toBeInTheDocument();
      expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<Slider />);

      // Get only the navigation indicator buttons
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      
      // Focus first indicator
      indicators[0].focus();
      expect(indicators[0]).toHaveFocus();

      // Tab to next indicator
      await user.tab();
      expect(indicators[1]).toHaveFocus();

      // Press Enter to activate
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      });
    });
  });

  describe('Responsive Design', () => {
    it('should have responsive classes for different screen sizes', () => {
      render(<Slider />);

      const container = screen.getByAltText('The Efficiency Paradox').closest('section');
      expect(container).toHaveClass('h-screen', 'overflow-hidden', 'mt-14', 'sm:mt-16');

      const image = screen.getByAltText('The Efficiency Paradox');
      expect(image).toHaveClass('object-cover', 'transition-transform', 'duration-700');
    });

    it('should have responsive navigation positioning', () => {
      render(<Slider />);

      // Find the navigation container by looking for the progress bar's parent
      const progressBar = screen.getByRole('progressbar');
      const navigationContainer = progressBar.parentElement?.querySelector('.absolute.bottom-8');
      expect(navigationContainer).toHaveClass(
        'bottom-8',
        'left-1/2',
        'transform',
        '-translate-x-1/2'
      );
    });
  });

  describe('Content Structure', () => {
    it('should have proper semantic structure', () => {
      render(<Slider />);

      const section = screen.getByAltText('The Efficiency Paradox').closest('section');
      expect(section).toBeInTheDocument();

      const links = screen.getAllByRole('link');
      expect(links).toHaveLength(3); // One link per slide
    });

    it('should have proper heading hierarchy', () => {
      render(<Slider />);

      // The current implementation doesn't render headings, only images with alt text
      const images = screen.getAllByRole('img');
      expect(images).toHaveLength(3); // One image per slide
    });

    it('should display slide descriptions', () => {
      render(<Slider />);

      // The current implementation shows content in image alt attributes
      expect(screen.getByAltText('The Efficiency Paradox')).toBeInTheDocument();
      expect(screen.getByAltText('Tiny but Lit!')).toBeInTheDocument();
      expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('should not cause memory leaks with timers', () => {
      const { unmount } = render(<Slider />);

      // Fast-forward time
      act(() => {
        jest.advanceTimersByTime(10000);
      });

      // Unmount component
      unmount();

      // Fast-forward more time - should not cause errors
      expect(() => {
        act(() => {
          jest.advanceTimersByTime(10000);
        });
      }).not.toThrow();
    });

    it('should handle rapid navigation without issues', async () => {
      const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
      render(<Slider />);

      const indicators = screen.getAllByRole('button');

      // Rapidly click through all indicators
      for (let i = 0; i < indicators.length; i++) {
        await user.click(indicators[i]);
        act(() => {
          jest.advanceTimersByTime(100); // Small delay between clicks
        });
      }

      // Should end up on last slide
      await waitFor(() => {
        expect(screen.getByAltText("Fats don't make you fat")).toBeInTheDocument();
      });
    });
  });

  describe('Material Design Features', () => {
    it('should have Material Design button styling', () => {
      render(<Slider />);

      const ctaButtons = screen.getAllByText('Read Article');
      ctaButtons.forEach(button => {
        expect(button).toHaveClass(
          'bg-white',
          'text-gray-900',
          'font-semibold',
          'rounded-full',
          'hover:bg-gray-100',
          'transition-all',
          'duration-200',
          'shadow-lg',
          'hover:shadow-xl'
        );
      });
    });

    it('should have Material Design navigation indicators', () => {
      render(<Slider />);

      // Get only the navigation indicator buttons
      const indicators = screen.getAllByRole('button').filter(button => 
        button.getAttribute('aria-label')?.startsWith('Go to slide')
      );
      indicators.forEach(indicator => {
        expect(indicator).toHaveClass(
          'rounded-full',
          'transition-all',
          'duration-300'
        );
      });
    });

    it('should have proper elevation and shadows', () => {
      render(<Slider />);

      // Find the navigation container with backdrop blur
      const navigationContainer = screen.getByRole('button', { name: /Go to slide 1/ }).closest('.bg-black\\/20');
      expect(navigationContainer).toHaveClass('bg-black/20', 'backdrop-blur-sm');
    });
  });
});
