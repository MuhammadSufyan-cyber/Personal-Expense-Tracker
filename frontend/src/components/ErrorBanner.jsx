export default function ErrorBanner({ message, onRetry }) {
  if (!message) return null;

  return (
    <div className="error" role="alert">
      <span>{message}</span>
      <button type="button" className="secondary" onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
