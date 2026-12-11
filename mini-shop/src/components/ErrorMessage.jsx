export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="status error" role="alert">
      <p>Something went wrong: {message}</p>
      <button type="button" className="button" onClick={onRetry}>Try again</button>
    </div>
  )
}
