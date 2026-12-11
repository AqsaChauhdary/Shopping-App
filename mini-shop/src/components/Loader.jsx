export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="status" role="status">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  )
}
