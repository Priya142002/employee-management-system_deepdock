import { Spinner } from 'react-bootstrap';

/**
 * LoadingSpinner Component
 * Reusable loading spinner with customizable size and message
 * @param {String} size - Size of spinner: 'sm', 'md', 'lg'
 * @param {String} message - Loading message to display
 * @param {Boolean} fullScreen - Whether to show full screen loading
 */
function LoadingSpinner({ size = 'md', message = 'Loading...', fullScreen = false }) {
  const spinnerSize = size === 'sm' ? 'spinner-border-sm' : '';
  
  const content = (
    <div className={`text-center ${fullScreen ? 'py-5' : 'py-3'}`}>
      <Spinner 
        animation="border" 
        role="status" 
        className={spinnerSize}
        variant="primary"
      >
        <span className="visually-hidden">Loading...</span>
      </Spinner>
      {message && (
        <p className="mt-2 text-muted">{message}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="d-flex justify-content-center align-items-center" 
           style={{ minHeight: '60vh' }}>
        {content}
      </div>
    );
  }

  return content;
}

export default LoadingSpinner;
