const React = require('react');

const NextImage = ({ src, alt = '', fill, priority, ...props }) => {
  // Filter out Next.js specific props that don't apply to regular img elements
  const imgProps = { 
    src: typeof src === 'string' ? src : '', 
    alt: alt, 
    ...props 
  };
  
  return React.createElement('img', imgProps);
};

module.exports = NextImage;
